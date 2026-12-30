/**
 * Live venue status helper calculated in Asia/Kolkata (IST),
 * so visitors anywhere see SOO Coffee's true Jubilee Hills status.
 */
export function getVenueLiveStatus() {
  const now = new Date()
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  const istDate = new Date(istString)
  const minutes = istDate.getHours() * 60 + istDate.getMinutes()

  // Café: 7:00 AM (420) – 11:00 PM (1380)
  const cafeOpen = minutes >= 420 && minutes < 1380
  // Pickleball Courts: 6:00 AM (360) – 12:00 AM (1440)
  const courtOpen = minutes >= 360 && minutes < 1440

  return {
    cafeOpen,
    cafeLabel: cafeOpen ? 'Café open until 11 PM' : 'Café opens at 7 AM',
    courtOpen,
    courtLabel: courtOpen ? 'Courts open until 12 AM' : 'Courts open at 6 AM',
    istTimeFormatted: istDate.toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
  }
}
