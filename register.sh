#!/system/bin/sh
# 一加15极限超频 - 读取设备主板 ID
for p in /sys/devices/soc0/serial_number /sys/devices/system/soc/soc0/serial_number; do
  if [ -r "$p" ]; then
    v=$(tr -d '\r\n[:space:]' < "$p" 2>/dev/null)
    if [ -n "$v" ]; then
      echo "设备主板 ID: $v"
      exit 0
    fi
  fi
done
echo "未能读取主板 ID，请使用 root 权限执行或直接在一加15极限超频 App 内复制。"
exit 1
