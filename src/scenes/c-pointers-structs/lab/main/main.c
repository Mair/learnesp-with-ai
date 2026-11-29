/*
 * c-pointers-structs: the video's programs (ESP-IDF v6.1, run in QEMU, machine esp32).
 * Each variant is a program exactly as the video shows it; see ../FACTS.md for the logs used.
 *
 * QEMU has no button: in the variants that count presses, button_level() plays three
 * scripted presses (1000-1200, 2000-2150, 3000-3300 ms after the scheduler starts) instead of
 * gpio_get_level(BUTTON). On screen the line reads gpio_get_level(BUTTON).
 *
 * LAB_VARIANT
 *   0  the finished program: gpio_config(&io_conf), esp_chip_info(&info) + log_chip(&info),
 *      the press counter with count_press(&presses)
 *   1  the first try: count_press(int count) gets a copy, presses stays 0
 *   2  the fix: count_press(int *count) + count_press(&presses), counts 1, 2, 3
 *   3  gpio_config + esp_chip_info, the field read with info.cores
 *   4  mistake: esp_chip_info(info) without the & (does not build)
 *   5  trap: a pointer set to NULL, followed (panics)
 *   6  trap: a pointer never set, followed
 *   7  mistake: log_chip writes a field through a const pointer (does not build)
 *   8  lab only: prints addresses and sizes for FACTS.md (not shown as code)
 *   9  lab only: variant 2 printing &presses and TAG (the addresses in the memory views)
 */
#include "driver/gpio.h"
#include "esp_chip_info.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#ifndef LAB_VARIANT
#define LAB_VARIANT 0
#endif

#define BUTTON GPIO_NUM_18

static const char *TAG = "button";

/* the simulated button (see the top of the file): 0 = pressed, active low */
static int button_level(void)
{
    int ms = xTaskGetTickCount() * portTICK_PERIOD_MS;
    return ((ms >= 1000 && ms < 1200) || (ms >= 2000 && ms < 2150) || (ms >= 3000 && ms < 3300)) ? 0 : 1;
}

#if LAB_VARIANT == 1
/* ── 1 · the first try ─────────────────────────────────────────────── */
void count_press(int count)
{
    count = count + 1;
}

void app_main(void)
{
    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);

    int last = 1, presses = 0;
    while (1) {
        int level = button_level();
        if (last == 1 && level == 0) {
            count_press(presses);
            ESP_LOGI(TAG, "presses: %d", presses);
        }
        last = level;
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

#elif LAB_VARIANT == 2
/* ── 2 · the fix: pass the address ─────────────────────────────────── */
void count_press(int *count)
{
    *count = *count + 1;
}

void app_main(void)
{
    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);

    int last = 1, presses = 0;
    while (1) {
        int level = button_level();
        if (last == 1 && level == 0) {
            count_press(&presses);
            ESP_LOGI(TAG, "presses: %d", presses);
        }
        last = level;
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

#elif LAB_VARIANT == 3 || LAB_VARIANT == 4
/* ── 3 · one struct in, one struct filled in ───────────────────────── */
void app_main(void)
{
    gpio_config_t io_conf = {
        .pin_bit_mask = 1ULL << BUTTON,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,
    };
    ESP_ERROR_CHECK(gpio_config(&io_conf));

    esp_chip_info_t info;
#if LAB_VARIANT == 4
    esp_chip_info(info);
#else
    esp_chip_info(&info);
#endif
    ESP_LOGI(TAG, "this chip has %d cores", info.cores);
}

#elif LAB_VARIANT == 5 || LAB_VARIANT == 6
/* ── 5, 6 · following a pointer that points at no variable ─────────── */
void count_press(int *count)
{
    *count = *count + 1;
}

void app_main(void)
{
#if LAB_VARIANT == 5
    int *count = NULL;
#else
    int *count;
#endif
    count_press(count);
    ESP_LOGI(TAG, "counted");
}

#elif LAB_VARIANT == 0 || LAB_VARIANT == 7
/* ── 0 · the finished program ──────────────────────────────────────── */
void count_press(int *count)
{
    *count = *count + 1;
}

void log_chip(const esp_chip_info_t *chip)
{
#if LAB_VARIANT == 7
    chip->cores = 4;
#endif
    ESP_LOGI(TAG, "this chip has %d cores", chip->cores);
}

void app_main(void)
{
    gpio_config_t io_conf = {
        .pin_bit_mask = 1ULL << BUTTON,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,
    };
    ESP_ERROR_CHECK(gpio_config(&io_conf));

    esp_chip_info_t info;
    esp_chip_info(&info);
    log_chip(&info);

    int last = 1, presses = 0;
    while (1) {
        int level = button_level();
        if (last == 1 && level == 0) {
            count_press(&presses);
            ESP_LOGI(TAG, "presses: %d", presses);
        }
        last = level;
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

#elif LAB_VARIANT == 8
/* ── 8 · lab only: addresses and sizes ─────────────────────────────── */
#include <stdio.h>
#include "esp_memory_utils.h"
void app_main(void)
{
    int presses = 0;
    int *count = &presses;
    gpio_config_t io_conf = {
        .pin_bit_mask = 1ULL << BUTTON,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,
    };
    esp_chip_info_t info;
    esp_chip_info(&info);
    printf("&presses = %p, count = %p, *count = %d\n", (void *)&presses, (void *)count, *count);
    printf("sizeof(int) = %u, sizeof(int *) = %u\n", (unsigned)sizeof(int), (unsigned)sizeof(int *));
    printf("sizeof(gpio_config_t) = %u, sizeof(esp_chip_info_t) = %u\n", (unsigned)sizeof(gpio_config_t), (unsigned)sizeof(esp_chip_info_t));
    printf("io_conf: mask=0x%llx mode=%d pull_up_en=%d pull_down_en=%d intr_type=%d\n",
           io_conf.pin_bit_mask, io_conf.mode, io_conf.pull_up_en, io_conf.pull_down_en, io_conf.intr_type);
    printf("info: model=%d features=0x%lx revision=%u cores=%u\n", info.model, (unsigned long)info.features, info.revision, info.cores);
    printf("TAG = %p, in flash (DROM): %d, sizeof(\"button\") = %u, TAG[6] = %d\n", (void *)TAG, esp_ptr_in_drom(TAG), (unsigned)sizeof("button"), TAG[6]);
}

#elif LAB_VARIANT == 9
/* ── 9 · lab only: variant 2's program, printing where presses and the TAG text live ── */
#include <stdio.h>
void count_press(int *count)
{
    *count = *count + 1;
}

void app_main(void)
{
    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);

    int last = 1, presses = 0;
    printf("&presses = %p, TAG = %p\n", (void *)&presses, (void *)TAG);
    while (1) {
        int level = button_level();
        if (last == 1 && level == 0) {
            count_press(&presses);
            ESP_LOGI(TAG, "presses: %d", presses);
        }
        last = level;
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}
#endif
