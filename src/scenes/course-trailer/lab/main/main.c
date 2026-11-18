// The course trailer's "agent" program, exactly as shown on screen: light the LED while the
// letterbox flap is open. A reed switch on the frame goes from FLAP to GND; the magnet on the
// flap holds it closed (0) while the flap is shut. Built only to check it compiles.
#include "driver/gpio.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#define FLAP GPIO_NUM_4
#define LED  GPIO_NUM_2

void app_main(void)
{
    gpio_reset_pin(FLAP);
    gpio_set_direction(FLAP, GPIO_MODE_INPUT);
    gpio_set_pull_mode(FLAP, GPIO_PULLUP_ONLY);
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);
    while (1) {
        int open = gpio_get_level(FLAP);
        gpio_set_level(LED, open);
        vTaskDelay(pdMS_TO_TICKS(50));
    }
}
