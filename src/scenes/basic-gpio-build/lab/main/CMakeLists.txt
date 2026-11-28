# The take's main/CMakeLists.txt is the empty-project template's one line,
#   idf_component_register(SRCS "main.c" INCLUDE_DIRS ".")
# (main needs no REQUIRES: it depends on every component). Lab only: -DLAB_STEP=1 builds the
# program after the first prompt (main_step1.c) instead of the one after the second (main.c).
if(DEFINED LAB_STEP AND LAB_STEP EQUAL 1)
    idf_component_register(SRCS "main_step1.c" INCLUDE_DIRS ".")
else()
    idf_component_register(SRCS "main.c" INCLUDE_DIRS ".")
endif()
