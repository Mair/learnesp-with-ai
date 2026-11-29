#include "driver/gpio.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "button_helper.h"

#define LED    GPIO_NUM_2
#define BUTTON GPIO_NUM_18

static const char *TAG = "button";

typedef struct {
    gpio_num_t pin;
    int on;
} led_t;

void toggle(void *arg)
{
    led_t *led = arg;
    led->on = 1 - led->on;
    gpio_set_level(led->pin, led->on);
    ESP_LOGI(TAG, "short press: LED %d", led->on);
}

void blink(void *arg)
{
    led_t *led = arg;
    ESP_LOGI(TAG, "long press: blink");
    gpio_set_level(led->pin, 1 - led->on);
    vTaskDelay(pdMS_TO_TICKS(200));
    gpio_set_level(led->pin, led->on);
}

void app_main(void)
{
    led_t led = { .pin = LED, .on = 0 };
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    watch_button(BUTTON, toggle, blink, &led);
}
