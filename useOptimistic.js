import { useState } from "react";

export function useOptimistic(initialValue) {
  const [value, setValue] = useState(initialValue);

  const updateOptimistic = (newValue, confirmFn) => {
    setValue(newValue); // tampilkan dulu perubahan
    confirmFn()
      .then(() => {})
      .catch(() => setValue(initialValue)); // kalau gagal balikin
  };

  return [value, updateOptimistic];
}
