#!/bin/bash
# menuconfig lab: builds every variant out of tree, runs the runnable ones in QEMU.
# The lab folder holds the program exactly as the video shows it at the end (main/main.c with
# CONFIG_LED_GPIO / CONFIG_BUTTON_GPIO, main/Kconfig.projbuild, sdkconfig.defaults). Each variant
# below is a copy in /tmp/menuconfiglab/src-<v> with one change, so the lab folder stays source-only.
#   p0   the program before this video: #define LED GPIO_NUM_2 / BUTTON GPIO_NUM_18, no Kconfig,
#        a new project's settings (no sdkconfig.defaults)
#   p1   p0 with your friend's edit: GPIO_NUM_4 / GPIO_NUM_19
#   s    p0 with esp_log_level_set("*", ESP_LOG_WARN); as the first line of app_main
#   w    p0 with Default log verbosity = Warning     (cfg/warn)
#   f    p0 with Flash size = 4 MB                    (cfg/flash4mb)
#   (the lab's main.c leaves the long press time out: btn_cfg = { 0 }; every variant before the
#    component's setting scene puts .long_press_time = 1000 back, as the components video had it)
#   k0   the lab with CONFIG_ pins (Kconfig.projbuild), a new project's settings
#   k1   k0 with your friend's pins: LED_GPIO 4, BUTTON_GPIO 19 (cfg/friend)
#   k2   k0 with a typo: CONFIG_LED_GIPO (does not build)
#   k3   k0 with LED_GPIO 34 in the defaults (outside its range)
#   l0   the lab's main.c: btn_cfg = { 0 } (the setting's default, 1500 ms), no sdkconfig.defaults
#   l1   l0 with BUTTON_LONG_PRESS_TIME_MS = 1000 (cfg/long1000)
#   d    the lab's main.c with cfg/flash4mb + cfg/long1000, then idf.py save-defconfig (→ the lab's sdkconfig.defaults)
#   e1   k0 built, then sdkconfig edited by hand: CONFIG_BUTTON_LONG_PRESS_TIME_MS=1500 → 3000, rebuilt
#   e2   k0 built, then sdkconfig edited by hand: CONFIG_LOG_DEFAULT_LEVEL=3 → 2 (the choice left alone), rebuilt
#   e3   k0 built, then CONFIG_BUTTON_LONG_PRESS_TIME_MS → 3000 with its "# default:" line deleted, rebuilt
#   z    the lab folder as it is (with its sdkconfig.defaults), no sdkconfig yet: run
#   z1   z with your friend's pins (cfg/friend on top of the lab's sdkconfig.defaults)
# usage: variants.sh [v…]   (default: all). Logs: /tmp/menuconfiglab/<v>-build.log, <v>.log
set -u
LAB=$(cd "$(dirname "$0")" && pwd)
W=/tmp/menuconfiglab
SIM=$LAB/sim/lab_presses
QEMU=~/.espressif/tools/tools/qemu-xtensa/esp_develop_9.2.2_20260417/qemu/bin/qemu-system-xtensa
eval "$(bash -c 'source ~/.espressif/tools/activate_idf_v6.1.sh >/dev/null 2>&1 </dev/null; export -p')"
idf() { python "$IDF_PATH/tools/idf.py" "$@"; }
mkdir -p $W
MC=/tmp/componentslab/registry-src/managed_components

prep() { # $1 variant → $W/src-$1 (no sdkconfig.defaults unless kept with $2 = keep)
  rm -rf "$W/src-$1" "$W/b-$1" "$W/sdkconfig.$1"; cp -R "$LAB" "$W/src-$1"
  rm -rf "$W/src-$1/logs" "$W/src-$1/cfg" "$W/src-$1/sim" "$W/src-$1/variants.sh" "$W/src-$1/screens"
  [ "${2:-}" = keep ] || rm -f "$W/src-$1/sdkconfig.defaults"
  # the registry downloads (the lock pins espressif/button 4.2.3)
  [ -d "$MC" ] && cp -R "$MC" "$W/src-$1/"
  return 0
}
struct1000() { # the long press time in the struct, as before the component's setting scene
  sed -i '' 's/btn_cfg = { 0 };/btn_cfg = { .long_press_time = 1000 };/' "$W/src-$1/main/main.c"
}
pre() { # the program before this video: #define pins, no Kconfig.projbuild, no sdkconfig.h include
  rm -f "$W/src-$1/main/Kconfig.projbuild"
  struct1000 "$1"
  sed -i '' -e '/#include "sdkconfig.h"/d' -e 's/CONFIG_LED_GPIO/GPIO_NUM_2/' -e 's/CONFIG_BUTTON_GPIO/GPIO_NUM_18/' "$W/src-$1/main/main.c"
}
build() { # $1 variant, $2 = defaults fragment(s) ("" = none), extra args…
  local v=$1 frag=$2; shift 2
  local extra=(-DEXTRA_COMPONENT_DIRS="$SIM")
  [ -n "$frag" ] && extra+=(-DSDKCONFIG_DEFAULTS="$frag")
  (cd "$W/src-$v" && idf -B "$W/b-$v" -DSDKCONFIG="$W/sdkconfig.$v" "${extra[@]}" "$@" build) > "$W/$v-build.log" 2>&1
  echo "$v build rc=$?"
}
run() { # $1 variant, $2 seconds
  (cd "$W/b-$1" && python -m esptool --chip esp32 merge-bin --fill-flash-size 4MB -o flash.bin @flash_args) > /dev/null 2>&1 || { echo "$1 merge failed"; return; }
  "$QEMU" -nographic -machine esp32 -drive file="$W/b-$1/flash.bin",if=mtd,format=raw -serial mon:stdio > "$W/$1.raw" 2>&1 &
  local pid=$!; sleep "$2"; kill $pid; wait $pid 2>/dev/null
  tr -d '\r' < "$W/$1.raw" | sed '/^$/d' > "$W/$1.log"
  echo "$1 run → $W/$1.log"
}
handedit() { # $1 variant, sed expression on its sdkconfig, then rebuild (same build dir)
  cp "$W/sdkconfig.$1" "$W/sdkconfig.$1.before"
  sed -i '' "$2" "$W/sdkconfig.$1"
  cp "$W/sdkconfig.$1" "$W/sdkconfig.$1.edited"
  (cd "$W/src-$1" && idf -B "$W/b-$1" -DSDKCONFIG="$W/sdkconfig.$1" -DEXTRA_COMPONENT_DIRS="$SIM" build) > "$W/$1-rebuild.log" 2>&1
  echo "$1 rebuild rc=$?"
}

for v in ${@:-p0 p1 s w f k0 k1 k2 k3 l0 l1 d e1 e2 e3 z}; do
  case $v in
    p0) prep p0; pre p0; build p0 ""; run p0 9 ;;
    p1) prep p1; pre p1
        sed -i '' -e 's/GPIO_NUM_2$/GPIO_NUM_4/' -e 's/GPIO_NUM_18$/GPIO_NUM_19/' "$W/src-p1/main/main.c"
        build p1 ""; run p1 9 ;;
    s)  prep s; pre s
        awk '/^void app_main\(void\)$/ { print; getline; print; print "    esp_log_level_set(\"*\", ESP_LOG_WARN);"; next } { print }' "$W/src-s/main/main.c" > "$W/s-main.c" && mv "$W/s-main.c" "$W/src-s/main/main.c"
        build s ""; run s 9 ;;
    w)  prep w; pre w; build w "$LAB/cfg/warn"; run w 9 ;;
    f)  prep f; pre f; build f "$LAB/cfg/flash4mb"; run f 9 ;;
    k0) prep k0; struct1000 k0; build k0 ""; run k0 9 ;;
    k1) prep k1; struct1000 k1; build k1 "$LAB/cfg/friend"; run k1 9 ;;
    k2) prep k2; struct1000 k2; sed -i '' 's/#define LED    CONFIG_LED_GPIO/#define LED    CONFIG_LED_GIPO/' "$W/src-k2/main/main.c"; build k2 "" ;;
    k3) prep k3; struct1000 k3; build k3 "$LAB/cfg/led34" ;;
    l0) prep l0; build l0 ""; run l0 9 ;;
    l1) prep l1; build l1 "$LAB/cfg/long1000"; run l1 9 ;;
    d)  prep d; build d "$LAB/cfg/flash4mb;$LAB/cfg/long1000"
        (cd "$W/src-d" && idf -B "$W/b-d" -DSDKCONFIG="$W/sdkconfig.d" -DEXTRA_COMPONENT_DIRS="$SIM" -DSDKCONFIG_DEFAULTS="$LAB/cfg/flash4mb;$LAB/cfg/long1000" save-defconfig) > "$W/d-save.log" 2>&1
        echo "d save-defconfig rc=$?"; ls -la "$W/src-d/" ;;
    e1) prep e1; struct1000 e1; build e1 ""; handedit e1 's/^CONFIG_BUTTON_LONG_PRESS_TIME_MS=1500$/CONFIG_BUTTON_LONG_PRESS_TIME_MS=3000/' ;;
    e2) prep e2; struct1000 e2; build e2 ""; handedit e2 's/^CONFIG_LOG_DEFAULT_LEVEL=3$/CONFIG_LOG_DEFAULT_LEVEL=2/' ;;
    e3) prep e3; struct1000 e3; build e3 ""
        cp "$W/sdkconfig.e3" "$W/sdkconfig.e3.before"
        awk '{ if ($0 == "# default:") { hold=1; buf=$0; next } if (hold) { hold=0; if ($0 == "CONFIG_BUTTON_LONG_PRESS_TIME_MS=1500") { print "CONFIG_BUTTON_LONG_PRESS_TIME_MS=3000"; next } print buf } print }' "$W/sdkconfig.e3.before" > "$W/sdkconfig.e3"
        cp "$W/sdkconfig.e3" "$W/sdkconfig.e3.edited"
        (cd "$W/src-e3" && idf -B "$W/b-e3" -DSDKCONFIG="$W/sdkconfig.e3" -DEXTRA_COMPONENT_DIRS="$SIM" build) > "$W/e3-rebuild.log" 2>&1
        echo "e3 rebuild rc=$?" ;;
    z)  prep z keep; build z ""; run z 9 ;;
    z1) prep z1 keep; build z1 "$W/src-z1/sdkconfig.defaults;$LAB/cfg/friend"; run z1 9 ;;
  esac
done
