/** Everyone who sleeps at the house counts towards the daily capacity. */
export const guestCount = (b) => (Number(b.adults) || 0) + (Number(b.children) || 0) + (Number(b.seniors) || 0);
