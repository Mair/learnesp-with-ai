#pragma once
#include "driver/gpio.h"

typedef void (*press_cb_t)(void *arg);

void watch_button(gpio_num_t pin, press_cb_t on_press,
                  press_cb_t on_long_press, void *arg);
