export function SearchWord(input, ArticleList, text) {
  const InputValue = input.toLowerCase().trim().split(/\s+/)
  return ArticleList.filter((item) => {
    InputValue.some((word) => {
      return word.includes(word)
    })
  })
}
