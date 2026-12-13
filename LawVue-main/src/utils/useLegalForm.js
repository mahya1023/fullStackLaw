import { reactive, ref, computed } from 'vue'
export function uselegalForm(getpage) {
  const commenWord = computed(() => {
    const page = getpage
    if (page === 'complaint') {
      return {
        namePage: 'دادخواست',
      }
    } else if (page === 'defene') {
      return {
        namePage: 'لایحه دفاعیه',
      }
    } else if (page === 'contract') {
      return { namePage: 'درخواست قرارداد' }
    }
  })
  async function submitForm() {
    const endpoint = page === 'complaint' ? '/api/dadkhast' : '/defaieh'
    await fetch(endpoint, {
      method: 'POST',
    })
  }
  return { commenWord, submitForm }
}
