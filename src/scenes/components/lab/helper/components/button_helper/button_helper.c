#include "button_helper.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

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
