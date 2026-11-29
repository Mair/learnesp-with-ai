/*
 * logging: the video's program (ESP-IDF v6.1, run in QEMU, machine esp32). See ../FACTS.md.
 *
 * The button-and-LED from Basic GPIO (LED on GPIO 2, button on GPIO 18 to ground, pull-up):
 * a press switches the LED, a press too short to count is ignored, and the program says what
 * it saw with ESP_LOGx under the tag "button". app_main below is the program as shown on screen.
 *
 * QEMU has no button: with LAB_SIM, gpio_get_level(BUTTON) plays a script of presses instead
 * (each call is one 10 ms pass of the loop). Labelled on screen "the presses are simulated".
 *
 * LAB_VARIANT
 *   0  the program as shown (ESP_LOGI / ESP_LOGW), presses simulated
 *   1  the first try: the same program with printf instead of ESP_LOGx
 *   2  the LED on GPIO 34 (input only), the result checked with if, logged with esp_err_to_name
 *   3  the same, the result printed with %d
 *   4  the LED on GPIO 34, the call wrapped in ESP_ERROR_CHECK (abort, restart, again)
 *   7  a format that doesn't match its value: "%s" given the int held
 *   8  logging on every pass of the loop (floods the monitor)
 *   9  ESP_ERROR_CHECK around gpio_get_level (an int, not an esp_err_t); button released
 *  10  the five levels, one line each (default level: Info)
 *  11  the same after esp_log_level_set("button", ESP_LOG_WARN)
 *  12  the same after esp_log_level_set("button", ESP_LOG_VERBOSE)
 */
#include <stdio.h>
#include "driver/gpio.h"
#include "esp_err.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#ifndef LAB_VARIANT
#define LAB_VARIANT 0
#endif

#if LAB_VARIANT == 2 || LAB_VARIANT == 3 || LAB_VARIANT == 4
#define LED    GPIO_NUM_34
#else
#define LED    GPIO_NUM_2
#endif
#define BUTTON GPIO_NUM_18

/* ── lab only: the simulated button ── */
static int sim_level(gpio_num_t pin)
{
    static int ms = 0;
    static const int presses[][2] = {
        {1000, 1200},   /* 200 ms */
        {2000, 2150},   /* 150 ms */
        {2600, 2620},   /* 20 ms: too short */
        {3000, 3400},   /* 400 ms */
    };
    int level = 1;      /* released (pull-up) */
    for (int i = 0; i < sizeof presses / sizeof presses[0]; i++) {
        if (ms >= presses[i][0] && ms < presses[i][1]) level = 0;
    }
    ms += 10;
    return level;
}
#define gpio_get_level(pin) sim_level(pin)
/* ── end lab only ── */

static const char *TAG = "button";

#if LAB_VARIANT >= 10
void app_main(void)
{
#if LAB_VARIANT == 11
    esp_log_level_set("button", ESP_LOG_WARN);
#elif LAB_VARIANT == 12
    esp_log_level_set("button", ESP_LOG_VERBOSE);
#endif
    ESP_LOGE(TAG, "LED setup failed");
    ESP_LOGW(TAG, "press of 20 ms is too short, ignored");
    ESP_LOGI(TAG, "press of 200 ms: LED 1");
    ESP_LOGD(TAG, "button level: 0");
    ESP_LOGV(TAG, "loop pass 412");
}
#else
void app_main(void)
{
    gpio_reset_pin(LED);
#if LAB_VARIANT == 2
    esp_err_t err = gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "LED setup failed: %s", esp_err_to_name(err));
        return;
    }
#elif LAB_VARIANT == 3
    esp_err_t err = gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "LED setup failed: %d", err);
        return;
    }
#elif LAB_VARIANT == 4
    ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));
#else
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
#endif
    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);
#if LAB_VARIANT == 9
    ESP_ERROR_CHECK(gpio_get_level(BUTTON));
#endif
#if LAB_VARIANT == 1
    printf("ready: LED on GPIO %d, button on GPIO %d\n", LED, BUTTON);
#else
    ESP_LOGI(TAG, "ready: LED on GPIO %d, button on GPIO %d", LED, BUTTON);
#endif

    int held = 0, led = 0;
    while (1) {
#if LAB_VARIANT == 8
        ESP_LOGI(TAG, "held: %d ms", held);
#endif
        if (gpio_get_level(BUTTON) == 0) {
            held = held + 10;
        } else if (held > 0) {
            if (held < 50) {
#if LAB_VARIANT == 1
                printf("press of %d ms is too short, ignored\n", held);
#else
                ESP_LOGW(TAG, "press of %d ms is too short, ignored", held);
#endif
            } else {
                led = 1 - led;
                gpio_set_level(LED, led);
#if LAB_VARIANT == 1
                printf("press of %d ms: LED %d\n", held, led);
#elif LAB_VARIANT == 7
                ESP_LOGI(TAG, "press of %s ms: LED %d", held, led);
#else
                ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);
#endif
            }
            held = 0;
        }
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}
#endif
