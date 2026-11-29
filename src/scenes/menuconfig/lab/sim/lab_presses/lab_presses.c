/* lab only: the simulated button (0 = pressed, active low), on GPIO 18 (yours) or GPIO 19 (your
 * friend's). Times in ms since the scheduler started (FreeRTOS tick count):
 *   short 1000-1200 · short 2000-2150 · long 3000-5000 (held 2 s) · short 5600-5800
 * The long press is held for 2 s so that both 1000 ms and 1500 ms long-press times fire.
 * Every other pin reads through to the real gpio_get_level(). */
#include "driver/gpio.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

int __real_gpio_get_level(gpio_num_t gpio_num);

int __wrap_gpio_get_level(gpio_num_t gpio_num)
{
    if (gpio_num != GPIO_NUM_18 && gpio_num != GPIO_NUM_19) return __real_gpio_get_level(gpio_num);
    static const int presses[][2] = {
        {1000, 1200}, {2000, 2150}, {3000, 5000}, {5600, 5800},
    };
    int ms = xTaskGetTickCount() * portTICK_PERIOD_MS;
    for (int i = 0; i < sizeof presses / sizeof presses[0]; i++) {
        if (ms >= presses[i][0] && ms < presses[i][1]) return 0;
    }
    return 1;
}
