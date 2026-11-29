#include "driver/gpio.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "iot_button.h"
#include "button_gpio.h"

#define LED    GPIO_NUM_2
#define BUTTON GPIO_NUM_18

static const char *TAG = "button";

typedef struct {
    gpio_num_t pin;
    int on;
} led_t;

void toggle(void *button, void *arg)
{
    led_t *led = arg;
    led->on = 1 - led->on;
    gpio_set_level(led->pin, led->on);
    ESP_LOGI(TAG, "short press: LED %d", led->on);
}

void blink(void *button, void *arg)
{
    led_t *led = arg;
    ESP_LOGI(TAG, "long press: blink");
    gpio_set_level(led->pin, 1 - led->on);
    vTaskDelay(pdMS_TO_TICKS(200));
    gpio_set_level(led->pin, led->on);
}

void app_main(void)
{
    static led_t led = { .pin = LED, .on = 0 };
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);

    button_config_t btn_cfg = { .long_press_time = 1000 };
    button_gpio_config_t gpio_cfg = { .gpio_num = BUTTON,
                                      .active_level = 0 };
    button_handle_t btn = NULL;
    ESP_ERROR_CHECK(iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn));

    ESP_ERROR_CHECK(iot_button_register_cb(btn, BUTTON_SINGLE_CLICK,
                                           NULL, toggle, &led));
    ESP_ERROR_CHECK(iot_button_register_cb(btn, BUTTON_LONG_PRESS_START,
                                           NULL, blink, &led));
}
