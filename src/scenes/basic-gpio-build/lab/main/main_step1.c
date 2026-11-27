#include <stdbool.h>
#include "driver/gpio.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#define LED    GPIO_NUM_2
#define BUTTON GPIO_NUM_18

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);

    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);

    while (1) {
        bool pressed = (gpio_get_level(BUTTON) == 0);
        gpio_set_level(LED, pressed);
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}
