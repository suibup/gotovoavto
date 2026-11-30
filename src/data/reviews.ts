/**
 * Отзывы. Добавляйте ТОЛЬКО настоящие отзывы с разрешения авторов.
 * Пока массив пуст — на сайте показывается ссылка на карточку в Яндекс Картах.
 */
export interface Review {
  author: string
  text: string
  date?: string
  source?: string // например, «Яндекс Карты»
  url?: string // ссылка на первоисточник
}

export const reviews: Review[] = []
