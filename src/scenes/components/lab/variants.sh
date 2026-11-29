#!/bin/bash
# components lab: builds every variant out of tree, runs the runnable ones in QEMU.
# The lab folders hold the programs exactly as the video shows them; each variant below is a
# copy in /tmp/componentslab/src-<v> with one change, so the folders stay source-only.
#   h0   the first try: watch_button cut into main/button_helper.c, no header, not in SRCS
#   h0b  h0 + a header main/button_helper.h included by main.c (button_helper.c still not in SRCS)
#   h1   helper/ as shown: components/button_helper, run in QEMU (presses simulated)
#   h2   h1 with the REQUIRES line left out of components/button_helper/CMakeLists.txt
#   h3   h1 with the INCLUDE_DIRS line left out
#   h4   h1 with PRIV_REQUIRES instead of REQUIRES
#   r0   a fresh copy of registry/ without its manifest, lock or code (folder button_project):
#        idf.py add-dependency "espressif/button^4.2.3" (as the registry page shows), then a build:
#        the manifest and the lock it writes are the ones kept in registry/
#   r1   registry/ as shown: espressif/button, run in QEMU (presses simulated)
#   r2   r1 after a build, then one line edited in managed_components/espressif__button, rebuilt
#   r2b  r2, then idf.py reconfigure (the component manager runs again) and a build
#   r3   registry/ with toggle and blink left in the helper's one-argument form (does not build)
# usage: variants.sh [v…]   (default: all). Logs: /tmp/componentslab/<v>-build.log, <v>.log
set -u
LAB=$(cd "$(dirname "$0")" && pwd)
W=/tmp/componentslab
SIM=$LAB/sim/lab_presses
QEMU=~/.espressif/tools/tools/qemu-xtensa/esp_develop_9.2.2_20260417/qemu/bin/qemu-system-xtensa
eval "$(bash -c 'source ~/.espressif/tools/activate_idf_v6.1.sh >/dev/null 2>&1 </dev/null; export -p')"
idf() { python "$IDF_PATH/tools/idf.py" "$@"; }
mkdir -p $W

prep() { # $1 variant, $2 source folder → $W/src-$1
  rm -rf "$W/src-$1"; cp -R "$LAB/$2" "$W/src-$1"
  # keep the registry downloads between runs (the lock pins the version)
  [ -d "$W/registry-src/managed_components" ] && [ "$2" = registry ] && cp -R "$W/registry-src/managed_components" "$W/src-$1/"
  return 0
}
build() { # $1 variant, $2 = sim|nosim
  local extra=()
  [ "$2" = sim ] && extra=(-DEXTRA_COMPONENT_DIRS="$SIM")
  (cd "$W/src-$1" && idf -B "$W/b-$1" -DSDKCONFIG="$W/sdkconfig.$1" ${extra[@]+"${extra[@]}"} build) > "$W/$1-build.log" 2>&1
  echo "$1 build rc=$?"
}
run() { # $1 variant, $2 seconds
  (cd "$W/b-$1" && python -m esptool --chip esp32 merge-bin --fill-flash-size 4MB -o flash.bin @flash_args) > /dev/null 2>&1 || { echo "$1 merge failed"; return; }
  "$QEMU" -nographic -machine esp32 -drive file="$W/b-$1/flash.bin",if=mtd,format=raw -serial mon:stdio > "$W/$1.raw" 2>&1 &
  local pid=$!; sleep "$2"; kill $pid; wait $pid 2>/dev/null
  tr -d '\r' < "$W/$1.raw" | sed '/^$/d' > "$W/$1.log"
  echo "$1 run → $W/$1.log"
}

for v in ${@:-h0 h0b h1 h2 h3 h4 r0 r1 r2 r2b r3}; do
  case $v in
    h0) prep h0 helper
        rm -rf "$W/src-h0/components"
        # main.c loses its include; the typedef and watch_button go to main/button_helper.c
        sed -i '' '/#include "button_helper.h"/d' "$W/src-h0/main/main.c"
        { echo '#include "driver/gpio.h"'; echo '#include "freertos/FreeRTOS.h"'; echo '#include "freertos/task.h"'; echo
          echo 'typedef void (*press_cb_t)(void *arg);'; echo
          sed -n '/^void watch_button/,$p' "$LAB/helper/components/button_helper/button_helper.c"; } > "$W/src-h0/main/button_helper.c"
        build h0 nosim ;;
    h0b) prep h0b helper
        rm -rf "$W/src-h0b/components"
        cp "$LAB/helper/components/button_helper/include/button_helper.h" "$W/src-h0b/main/"
        cp "$LAB/helper/components/button_helper/button_helper.c" "$W/src-h0b/main/"
        build h0b nosim ;;
    h1) prep h1 helper; build h1 sim; run h1 9 ;;
    h2) prep h2 helper
        sed -i '' -e 's/"include"$/"include")/' -e '/REQUIRES esp_driver_gpio/d' "$W/src-h2/components/button_helper/CMakeLists.txt"
        build h2 nosim ;;
    h3) prep h3 helper
        sed -i '' -e 's/"button_helper.c"$/"button_helper.c"/' -e '/INCLUDE_DIRS "include"/d' "$W/src-h3/components/button_helper/CMakeLists.txt"
        build h3 nosim ;;
    h4) prep h4 helper
        sed -i '' 's/ REQUIRES esp_driver_gpio/ PRIV_REQUIRES esp_driver_gpio/' "$W/src-h4/components/button_helper/CMakeLists.txt"
        build h4 nosim ;;
    r0) rm -rf "$W/r0/button_project"; mkdir -p "$W/r0/button_project/main"
        cp "$LAB/registry/CMakeLists.txt" "$W/r0/button_project/"; cp "$LAB/registry/main/CMakeLists.txt" "$W/r0/button_project/main/"
        printf 'void app_main(void)\n{\n}\n' > "$W/r0/button_project/main/main.c"
        (cd "$W/r0/button_project" && idf add-dependency "espressif/button^4.2.3") > "$W/r0-add.log" 2>&1
        (cd "$W/r0/button_project" && idf -B "$W/b-r0" -DSDKCONFIG="$W/sdkconfig.r0" build) > "$W/r0-build.log" 2>&1
        echo "r0 rc=$?" ;;
    r1) prep r1 registry; build r1 sim; run r1 9 ;;
    r2) [ -d "$W/src-r1/managed_components" ] || { echo "r2 needs r1"; continue; }
        sed -i '' 's/IoT Button Version: %d.%d.%d/IoT Button Version %d.%d.%d (edited)/' "$W/src-r1/managed_components/espressif__button/iot_button.c"
        (cd "$W/src-r1" && idf -B "$W/b-r1" -DSDKCONFIG="$W/sdkconfig.r1" -DEXTRA_COMPONENT_DIRS="$SIM" build) > "$W/r2-build.log" 2>&1
        echo "r2 rc=$?" ;;
    r2b) (cd "$W/src-r1" && idf -B "$W/b-r1" -DSDKCONFIG="$W/sdkconfig.r1" -DEXTRA_COMPONENT_DIRS="$SIM" reconfigure build) > "$W/r2b-build.log" 2>&1
        echo "r2b rc=$?" ;;
    r3) prep r3 registry
        sed -i '' -e 's/^void toggle(void \*button, void \*arg)/void toggle(void *arg)/' -e 's/^void blink(void \*button, void \*arg)/void blink(void *arg)/' "$W/src-r3/main/main.c"
        build r3 nosim ;;
  esac
done
