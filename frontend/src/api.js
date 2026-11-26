import { ref } from 'vue';

export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Check that it is running.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

// Shared loading / error / success state for stores
export function useStatus() {
  const loading = ref(false), error = ref(''), message = ref('');
  async function run(task, success = '') {
    loading.value = true; error.value = ''; message.value = '';
    try {
      const result = await task();
      message.value = typeof success === 'function' ? success(result) : success;
      return true;
    } catch (e) {
      error.value = e.message;
      return false;
    } finally {
      loading.value = false;
    }
  }
  return { loading, error, message, run };
}
