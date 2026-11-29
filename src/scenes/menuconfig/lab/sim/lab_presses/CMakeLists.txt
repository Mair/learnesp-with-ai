# lab only (not in the video): QEMU has no button, so every call to gpio_get_level() in the
# program (button_helper.c, or the espressif/button component) is routed to __wrap_gpio_get_level
# below, which plays a script of presses on GPIO 18. Added with -DEXTRA_COMPONENT_DIRS=<this dir>.
idf_component_register(SRCS "lab_presses.c" PRIV_REQUIRES esp_driver_gpio freertos WHOLE_ARCHIVE)
target_link_libraries(${COMPONENT_LIB} INTERFACE "-Wl,--wrap=gpio_get_level")
