import placeholder from '../assets/placeholder.jpg'

/**
 * Everything personal lives here. Swap the copy and drop real photos into
 * `src/assets`, then import them and replace `placeholder` below.
 */
export const her = {
  name: 'Irewunmi',
  shortName: 'Ire',
  from: 'Ayo',
}

export type Photo = {
  src: string
  caption: string
  alt: string
}

export const photos: Photo[] = [
  { src: placeholder, caption: 'The first time I saw that smile', alt: `${her.name} smiling` },
  { src: placeholder, caption: 'You, being effortlessly you', alt: `${her.name} laughing` },
  { src: placeholder, caption: 'That day I could not stop staring', alt: `${her.name} outdoors` },
  { src: placeholder, caption: 'Us, and the beginning of everything', alt: `${her.name} and me` },
  { src: placeholder, caption: 'Golden hour looks good on you', alt: `${her.name} at sunset` },
  { src: placeholder, caption: 'My favourite view', alt: `A portrait of ${her.name}` },
]

export const reasons = [
  { emoji: '😂', title: 'Your laugh', body: 'It rearranges my whole day. I would embarrass myself daily just to hear it.' },
  { emoji: '🧠', title: 'Your mind', body: 'You think in a way that makes me want to be better at everything I do.' },
  { emoji: '🤍', title: 'Your heart', body: 'Kind in the quiet ways nobody claps for. I notice. I always notice.' },
  { emoji: '🔥', title: 'Your fire', body: 'You go after what you want, and it is genuinely one of the most attractive things about you.' },
  { emoji: '🕊️', title: 'Your peace', body: 'Somehow the noise gets quieter when you are around.' },
  { emoji: '✨', title: 'Just you', body: 'Not a version of you. You. Exactly as you already are.' },
]

export const timeline = [
  { when: 'The beginning', title: 'I noticed you', body: 'And then I could not un-notice you. Very inconvenient. Zero regrets.' },
  { when: 'Somewhere along the way', title: 'We started talking', body: 'Conversations that were supposed to be five minutes and became hours.' },
  { when: 'Then', title: 'I started looking forward to you', body: 'Your name on my screen became my favourite notification.' },
  { when: 'Today', title: 'I built you a website', body: 'Because a text felt too small for what I want to ask you.' },
]

export const promises = [
  'I will always choose you, out loud.',
  'Your wins are my wins. Loudly. Publicly.',
  'Bad days get patience, not distance.',
  'Food will be shared. Mostly.',
  'You will never have to guess how I feel.',
]
