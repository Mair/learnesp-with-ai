#include <stdbool.h>
#include <stdio.h>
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

    bool led_on = false;
    int last = 1;
    while (1) {
        int level = gpio_get_level(BUTTON);
        if (last == 1 && level == 0) {
            led_on = !led_on;
            gpio_set_level(LED, led_on);
            if (led_on) {
                printf("LED on\n");
            } else {
                printf("LED off\n");
            }
        }
        last = level;
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}
