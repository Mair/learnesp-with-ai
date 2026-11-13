/*
 * freertos-semaphores: the video's programs (ESP-IDF v6.0.2), run on a real ESP32-S3
 * (target esp32s3) to get the logs shown on screen; see FACTS.md.
 *
 * LAB_VARIANT (not on screen):
 *   0  a signal: setup gives a binary semaphore when it's done; work waits on it, then
 *      switches the "ready" LED on (GPIO 2)
 *   1  the first try: a flag that work checks every 100 ms
 *   2  five jobs done in quick succession, one binary semaphore: work handles some of them
 *   3  as 2, with a counting semaphore (max 10, starts at 0): work handles all five
 *   4  a counting semaphore as a pile of keys (max 2, starts at 2): four tasks, two at a time
 *   5  the trap: a binary semaphore as the lock in the priority inversion program
 *   6  a binary semaphore starts empty: used as a lock without a first give, nobody gets in
 *   7  as 5, with the mutex (the priority inversion video's program, on this board)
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

static const char *TAG = "sem";

// Keep the CPU busy for about ms milliseconds of this task's own running time.
static void work(int ms)
{
    for (int i = 0; i < ms; i++) {
        int64_t end = esp_timer_get_time() + 1000;
        while (esp_timer_get_time() < end) {
        }
    }
}

#if LAB_VARIANT == 0 || LAB_VARIANT == 1
// ── a signal: "setup is done" ──────────────────────────────────────────────
#if LAB_VARIANT == 1
static volatile bool setup_done = false;
#else
static SemaphoreHandle_t ready;
#endif
static volatile int64_t done_at;

#define LED GPIO_NUM_2

static void setup_task(void *arg)
{
    ESP_LOGI(TAG, "setup: getting things ready");
    work(1234);                        // takes a while
    ESP_LOGI(TAG, "setup: done");
    done_at = esp_timer_get_time();
#if LAB_VARIANT == 1
    setup_done = true;
#else
    xSemaphoreGive(ready);
#endif
    vTaskDelete(NULL);
}

static void work_task(void *arg)
{
    ESP_LOGI(TAG, "work: waiting for setup");
#if LAB_VARIANT == 1
    int checks = 0;
    while (!setup_done) {
        checks++;
        vTaskDelay(pdMS_TO_TICKS(100));
    }
    gpio_set_level(LED, 1);            // ready: LED on
    int64_t late = esp_timer_get_time() - done_at;
    ESP_LOGI(TAG, "work: LED on %lld us after setup was done (checked %d times)", late, checks);
#else
    xSemaphoreTake(ready, portMAX_DELAY);
    gpio_set_level(LED, 1);            // ready: LED on
    int64_t late = esp_timer_get_time() - done_at;
    ESP_LOGI(TAG, "work: LED on %lld us after setup was done", late);
#endif
    vTaskDelete(NULL);
}

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
#if LAB_VARIANT == 0
    ready = xSemaphoreCreateBinary();
#endif
    xTaskCreate(work_task, "work", 4096, NULL, 5, NULL);
    xTaskCreate(setup_task, "setup", 4096, NULL, 5, NULL);
}

#elif LAB_VARIANT == 2 || LAB_VARIANT == 3
// ── counting events: five jobs done, one after another ─────────────────────
static SemaphoreHandle_t job_done;

static void jobs_task(void *arg)
{
    for (int n = 1; n <= 5; n++) {
        work(20);                      // each job takes 20 ms
        BaseType_t ok = xSemaphoreGive(job_done);
        ESP_LOGI(TAG, "jobs: job %d done, give %s", n, ok == pdTRUE ? "ok" : "failed (already given)");
    }
    vTaskDelete(NULL);
}

static void work_task(void *arg)
{
    int handled = 0;
    while (xSemaphoreTake(job_done, pdMS_TO_TICKS(1000)) == pdTRUE) {
        handled++;
        ESP_LOGI(TAG, "work: handling job %d", handled);
        vTaskDelay(pdMS_TO_TICKS(100));   // each one takes 100 ms to handle
    }
    ESP_LOGI(TAG, "work: handled %d jobs", handled);
    vTaskDelete(NULL);
}

void app_main(void)
{
#if LAB_VARIANT == 2
    job_done = xSemaphoreCreateBinary();
#else
    job_done = xSemaphoreCreateCounting(10, 0);
#endif
    xTaskCreate(work_task, "work", 4096, NULL, 5, NULL);
    xTaskCreate(jobs_task, "jobs", 4096, NULL, 5, NULL);
}

#elif LAB_VARIANT == 4
// ── a pile of keys: two slots, four tasks ──────────────────────────────────
static SemaphoreHandle_t slots;

static void user_task(void *arg)
{
    const char *name = pcTaskGetName(NULL);
    xSemaphoreTake(slots, portMAX_DELAY);
    ESP_LOGI(TAG, "%s: in, %u slot(s) left", name, (unsigned)uxSemaphoreGetCount(slots));
    vTaskDelay(pdMS_TO_TICKS(300));    // uses its slot for 300 ms
    ESP_LOGI(TAG, "%s: out", name);
    xSemaphoreGive(slots);
    vTaskDelete(NULL);
}

void app_main(void)
{
    slots = xSemaphoreCreateCounting(2, 2);
    xTaskCreate(user_task, "A", 4096, NULL, 5, NULL);
    xTaskCreate(user_task, "B", 4096, NULL, 5, NULL);
    xTaskCreate(user_task, "C", 4096, NULL, 5, NULL);
    xTaskCreate(user_task, "D", 4096, NULL, 5, NULL);
}

#elif LAB_VARIANT == 5 || LAB_VARIANT == 6 || LAB_VARIANT == 7
// ── a binary semaphore as a lock (the priority inversion program) ──────────
static SemaphoreHandle_t lock;

static void low_task(void *arg)
{
#if LAB_VARIANT == 6
    ESP_LOGI(TAG, "low: waiting for the lock");
    if (xSemaphoreTake(lock, pdMS_TO_TICKS(3000)) != pdTRUE) {
        ESP_LOGW(TAG, "low: no lock after 3 s");
        vTaskDelete(NULL);
    }
#else
    xSemaphoreTake(lock, portMAX_DELAY);
#endif
    ESP_LOGI(TAG, "low: took the lock");
    work(50);
    ESP_LOGI(TAG, "low: priority %u, giving it back", uxTaskPriorityGet(NULL));
    xSemaphoreGive(lock);
    vTaskDelete(NULL);
}

static void medium_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(20));
    ESP_LOGI(TAG, "medium: busy for 1000 ms");
    work(1000);
    ESP_LOGI(TAG, "medium: done");
    vTaskDelete(NULL);
}

static void high_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(30));
    ESP_LOGI(TAG, "high: needs the lock");
    int64_t start = esp_timer_get_time();
    xSemaphoreTake(lock, portMAX_DELAY);
    ESP_LOGI(TAG, "high: got it after %lld ms", (esp_timer_get_time() - start) / 1000);
    xSemaphoreGive(lock);
    vTaskDelete(NULL);
}

void app_main(void)
{
#if LAB_VARIANT == 7
    lock = xSemaphoreCreateMutex();
#else
    lock = xSemaphoreCreateBinary();
#endif
#if LAB_VARIANT == 5
    xSemaphoreGive(lock);              // a binary semaphore starts empty: fill it first
#endif
    xTaskCreatePinnedToCore(low_task, "low", 2048, NULL, 1, NULL, 0);
#if LAB_VARIANT == 5 || LAB_VARIANT == 7
    xTaskCreatePinnedToCore(medium_task, "medium", 2048, NULL, 2, NULL, 0);
    xTaskCreatePinnedToCore(high_task, "high", 2048, NULL, 3, NULL, 0);
#endif
}
#endif
