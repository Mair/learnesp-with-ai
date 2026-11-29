/*
 * c-callbacks: the video's programs (ESP-IDF v6.1, run in QEMU, machine esp32).
 * Each variant is a program exactly as the video shows it; see ../FACTS.md for the logs used.
 *
 * The button and LED from Basic GPIO (LED on GPIO 2, button on GPIO 18 to ground, pull-up).
 * QEMU has no button: gpio_get_level(pin) is replaced below by sim_level(), which plays a script
 * of presses (times in ms since the scheduler started, from the FreeRTOS tick count, so a
 * callback that blocks really does miss a press). On screen the line reads gpio_get_level(pin).
 *   short 1000-1200 · short 2000-2150 · long 3000-4500 · short 5000-5200 · short 10000-10200
 *
 * LAB_VARIANT
 *   0  the program with callbacks: watch_button(BUTTON, toggle, blink, &led)
 *   1  the first try: the LED lines inside watch_button
 *   2  the same watch_button, another program: count_press / reset_count with &presses
 *   3  esp_register_shutdown_handler(say_goodbye), then esp_restart() after 3 s
 *   4  mistake: esp_register_shutdown_handler(say_goodbye()) — brackets (does not build)
 *   5  mistake: toggle(led_t *led) doesn't match press_cb_t (does not build)
 *   6  trap: blink waits 5000 ms instead of 200 → the press at 5000 ms is lost
 *   7  lab only: variant 0 printing the addresses of toggle, blink and led (not shown as code)
 */
#include <stdio.h>
#include "driver/gpio.h"
#include "esp_log.h"
#include "esp_system.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#ifndef LAB_VARIANT
#define LAB_VARIANT 0
#endif

#define LED    GPIO_NUM_2
#define BUTTON GPIO_NUM_18

static const char *TAG = "button";

/* ── lab only: the simulated button (0 = pressed, active low) ── */
static int sim_level(gpio_num_t pin)
{
    static const int presses[][2] = {
        {1000, 1200}, {2000, 2150}, {3000, 4500}, {5000, 5200}, {10000, 10200},
    };
    int ms = xTaskGetTickCount() * portTICK_PERIOD_MS;
    int level = 1;
    for (int i = 0; i < sizeof presses / sizeof presses[0]; i++) {
        if (ms >= presses[i][0] && ms < presses[i][1]) level = 0;
    }
    return level;
}
#define gpio_get_level(pin) sim_level(pin)
/* ── end lab only ── */

#if LAB_VARIANT == 1
/* ── 1 · the first try: your LED lines inside the button code ──────── */
void watch_button(gpio_num_t pin)
{
    gpio_reset_pin(pin);
    gpio_set_direction(pin, GPIO_MODE_INPUT);
    gpio_set_pull_mode(pin, GPIO_PULLUP_ONLY);
    int held = 0, led = 0;
    while (1) {
        if (gpio_get_level(pin) == 0) {
            held = held + 10;
            if (held == 1000) {
                ESP_LOGI(TAG, "long press: blink");
                gpio_set_level(LED, 1 - led);
                vTaskDelay(pdMS_TO_TICKS(200));
                gpio_set_level(LED, led);
            }
        } else if (held > 0) {
            if (held < 1000) {
                led = 1 - led;
                gpio_set_level(LED, led);
                ESP_LOGI(TAG, "short press: LED %d", led);
            }
            held = 0;
        }
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    watch_button(BUTTON);
}

#elif LAB_VARIANT == 3 || LAB_VARIANT == 4
/* ── 3 · ESP-IDF takes a callback: esp_register_shutdown_handler ──── */
void say_goodbye(void)
{
    ESP_LOGI(TAG, "goodbye");
}

void app_main(void)
{
#if LAB_VARIANT == 4
    ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye()));
#else
    ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye));
#endif
    ESP_LOGI(TAG, "restarting in 3 s");
    vTaskDelay(pdMS_TO_TICKS(3000));
    esp_restart();
}

#else
/* ── 0, 2, 5, 6, 7 · the button code with callbacks ────────────────── */
typedef void (*press_cb_t)(void *arg);

void watch_button(gpio_num_t pin, press_cb_t on_press,
                  press_cb_t on_long_press, void *arg)
{
    gpio_reset_pin(pin);
    gpio_set_direction(pin, GPIO_MODE_INPUT);
    gpio_set_pull_mode(pin, GPIO_PULLUP_ONLY);
    int held = 0;
    while (1) {
        if (gpio_get_level(pin) == 0) {
            held = held + 10;
            if (held == 1000) {
                on_long_press(arg);
            }
        } else if (held > 0) {
            if (held < 1000) {
                on_press(arg);
            }
            held = 0;
        }
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

#if LAB_VARIANT == 2
/* ── 2 · another program, the same button code ─────────────────────── */
void count_press(void *arg)
{
    int *count = arg;
    *count = *count + 1;
    ESP_LOGI(TAG, "presses: %d", *count);
}

void reset_count(void *arg)
{
    int *count = arg;
    *count = 0;
    ESP_LOGI(TAG, "long press: count reset");
}

void app_main(void)
{
    int presses = 0;
    watch_button(BUTTON, count_press, reset_count, &presses);
}

#else
/* ── 0 · your code: the LED lines in two functions of your own ─────── */
typedef struct {
    gpio_num_t pin;
    int on;
} led_t;

#if LAB_VARIANT == 5
void toggle(led_t *led)
{
#else
void toggle(void *arg)
{
    led_t *led = arg;
#endif
    led->on = 1 - led->on;
    gpio_set_level(led->pin, led->on);
    ESP_LOGI(TAG, "short press: LED %d", led->on);
}

void blink(void *arg)
{
    led_t *led = arg;
    ESP_LOGI(TAG, "long press: blink");
    gpio_set_level(led->pin, 1 - led->on);
#if LAB_VARIANT == 6
    vTaskDelay(pdMS_TO_TICKS(5000));
#else
    vTaskDelay(pdMS_TO_TICKS(200));
#endif
    gpio_set_level(led->pin, led->on);
}

void app_main(void)
{
    led_t led = { .pin = LED, .on = 0 };
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
#if LAB_VARIANT == 7
    printf("toggle = %p, blink = %p, &led = %p, sizeof(press_cb_t) = %u\n",
           (void *)toggle, (void *)blink, (void *)&led, (unsigned)sizeof(press_cb_t));
#endif
    watch_button(BUTTON, toggle, blink, &led);
}
#endif
#endif
