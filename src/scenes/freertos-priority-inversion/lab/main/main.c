/*
 * freertos-priority-inversion: the video's program (ESP-IDF v6.0.2).
 * Built and run in QEMU (esp32) to get the real logs shown on screen; see FACTS.md.
 * All three tasks are pinned to core 0, so they really compete for one CPU.
 * The high task switches a warning LED on (GPIO 2) as soon as it has the lock.
 *
 * LAB_VARIANT (not on screen):
 *   0  the program as shown: the shared thing is guarded by a mutex (priority inheritance)
 *   1  the first try: a home-made lock, a flag (busy) that high polls (priority inversion)
 *   2  the trap: low sleeps (vTaskDelay) while it holds the mutex
 *   3  short locked parts: low takes the mutex for 5 ms at a time, ten times (50 ms in all)
 *
 * LAB_TRACE (not on screen, -DLAB_TRACE=1): also records esp_timer_get_time() at the key
 * moments (MARK) and prints them 3 s later from an idle-priority task, so the chart's
 * positions can be checked against microsecond times (FACTS.md). The MARKs compile to nothing
 * in the runs whose logs are shown.
 */
#include <stdbool.h>
#include "driver/gpio.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "freertos/semphr.h"

#ifndef LAB_VARIANT
#define LAB_VARIANT 0
#endif

#define LED GPIO_NUM_2

static const char *TAG = "inv";

#ifdef LAB_TRACE
static int64_t T[7];
#define MARK(i) (T[i] = esp_timer_get_time())
#else
#define MARK(i)
#endif

#if LAB_VARIANT == 1
static volatile bool busy = false;
#else
static SemaphoreHandle_t lock;
#endif

// Keep the CPU busy for about ms milliseconds of this task's own running time.
static void work(int ms)
{
    for (int i = 0; i < ms; i++) {
        int64_t end = esp_timer_get_time() + 1000;
        while (esp_timer_get_time() < end) {
        }
    }
}

static void low_task(void *arg)
{
#if LAB_VARIANT == 3
    MARK(0);
    ESP_LOGI(TAG, "low: ten short turns");
    for (int i = 0; i < 10; i++) {
        xSemaphoreTake(lock, portMAX_DELAY);
        work(5);                       // a short locked part
        xSemaphoreGive(lock);
    }
    MARK(6);
    ESP_LOGI(TAG, "low: done");
#else
#if LAB_VARIANT == 1
    while (busy) {
        vTaskDelay(pdMS_TO_TICKS(10));
    }
    busy = true;
#else
    xSemaphoreTake(lock, portMAX_DELAY);
#endif
    MARK(0);
    ESP_LOGI(TAG, "low: took the lock");
#if LAB_VARIANT == 2
    vTaskDelay(pdMS_TO_TICKS(500));    // the trap: sleeping while holding it
#else
    work(50);                          // uses the buffer: 50 ms of work
#endif
    ESP_LOGI(TAG, "low: priority %u, giving it back", uxTaskPriorityGet(NULL));
    MARK(1);
#if LAB_VARIANT == 1
    busy = false;
#else
    xSemaphoreGive(lock);
#endif
#endif
    vTaskDelete(NULL);
}

static void medium_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(20));
    MARK(2);
    ESP_LOGI(TAG, "medium: busy for 1000 ms");
    work(1000);                        // never touches the buffer
    MARK(3);
    ESP_LOGI(TAG, "medium: done");
    vTaskDelete(NULL);
}

static void high_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(30));
    MARK(4);
    ESP_LOGI(TAG, "high: needs the lock");
    int64_t start = esp_timer_get_time();
#if LAB_VARIANT == 1
    while (busy) {
        vTaskDelay(pdMS_TO_TICKS(10));
    }
    busy = true;
#else
    xSemaphoreTake(lock, portMAX_DELAY);
#endif
    MARK(5);
    gpio_set_level(LED, 1);            // it has the buffer: warning LED on
    ESP_LOGI(TAG, "high: LED on after %lld ms", (esp_timer_get_time() - start) / 1000);
#if LAB_VARIANT == 1
    busy = false;
#else
    xSemaphoreGive(lock);
#endif
    vTaskDelete(NULL);
}

#ifdef LAB_TRACE
static void trace_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(3000));
    ESP_LOGI(TAG, "trace, us after low's first line: give %lld, medium wakes %lld, medium done %lld, high wakes %lld, high has it %lld, low done %lld",
             T[1] - T[0], T[2] - T[0], T[3] - T[0], T[4] - T[0], T[5] - T[0], T[6] - T[0]);
    vTaskDelete(NULL);
}
#endif

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
#if LAB_VARIANT != 1
    lock = xSemaphoreCreateMutex();
#endif
#ifdef LAB_TRACE
    xTaskCreatePinnedToCore(trace_task, "trace", 3072, NULL, 0, NULL, 0);
#endif
    xTaskCreatePinnedToCore(low_task, "low", 2048, NULL, 1, NULL, 0);
    xTaskCreatePinnedToCore(medium_task, "medium", 2048, NULL, 2, NULL, 0);
    xTaskCreatePinnedToCore(high_task, "high", 2048, NULL, 3, NULL, 0);
}
