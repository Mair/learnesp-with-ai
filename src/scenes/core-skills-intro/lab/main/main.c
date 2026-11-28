/*
 * core-skills-intro: the program behind the log lines in the intro's monitor panels
 * (ESP-IDF v6.1, run in QEMU, machine esp32). The intro shows no code: only what this prints.
 * See ../FACTS.md.
 *
 * The button-and-LED from Basic GPIO (LED on GPIO 2, button on GPIO 18 to ground, pull-up),
 * grown the way the intro's "want" describes: a short press switches the LED on or off, a long
 * press (1.5 s, the espressif/button component's default) makes it blink, and the program says
 * what it saw with ESP_LOGx under the tag "button".
 *
 * QEMU has no button: press_level() plays a script of presses instead of gpio_get_level(BUTTON).
 *
 * LAB_VARIANT
 *   0  the program: ready line, two short presses, one press too short to count, one long press
 *   1  the same, with the LED put on GPIO 34 (input only): the setup call fails, and the
 *      program logs the error code by name with esp_err_to_name()
 * Config variant: variant 0 built with sdkconfig.warn (Default log verbosity = Warning).
 */
#include <stdbool.h>
#include "driver/gpio.h"
#include "esp_err.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#ifndef LAB_VARIANT
#define LAB_VARIANT 0
#endif

#if LAB_VARIANT == 1
#define LED    GPIO_NUM_34
#else
#define LED    GPIO_NUM_2
#endif
#define BUTTON GPIO_NUM_18

#define SHORT_MS 50
#define LONG_MS  1500

static const char *TAG = "button";

/* the simulated button: 0 = pressed (active low), times in ms since the loop started */
static int press_level(int ms)
{
    static const int presses[][2] = {
        {1000, 1200},   /* short */
        {2000, 2150},   /* short */
        {2600, 2620},   /* too short to count */
        {3000, 4800},   /* long */
    };
    for (int i = 0; i < sizeof presses / sizeof presses[0]; i++) {
        if (ms >= presses[i][0] && ms < presses[i][1]) return 0;
    }
    return 1;
}

void app_main(void)
{
    gpio_reset_pin(LED);
    esp_err_t err = gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "LED setup failed: %s", esp_err_to_name(err));
        return;
    }
    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);
    ESP_LOGI(TAG, "ready: LED on GPIO %d, button on GPIO %d", LED, BUTTON);

    bool led = false, blinking = false;
    int ms = 0, down_at = -1;
    while (1) {
        int level = press_level(ms);
        if (level == 0 && down_at < 0) down_at = ms;
        if (level == 0 && down_at >= 0 && ms - down_at == LONG_MS) {
            blinking = true;
            ESP_LOGI(TAG, "long press: LED blinking");
        }
        if (level == 1 && down_at >= 0) {
            int held = ms - down_at;
            if (held < SHORT_MS) {
                ESP_LOGW(TAG, "press of %d ms is too short, ignored", held);
            } else if (held < LONG_MS) {
                led = !led;
                blinking = false;
                ESP_LOGI(TAG, "short press: LED %s", led ? "on" : "off");
            }
            down_at = -1;
        }
        gpio_set_level(LED, blinking ? (ms / 250) % 2 : led);
        if (ms >= 6000) break;
        vTaskDelay(pdMS_TO_TICKS(10));
        ms += 10;
    }
    ESP_LOGI(TAG, "lab run done");
}
