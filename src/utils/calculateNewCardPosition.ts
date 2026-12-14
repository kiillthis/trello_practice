export default function calculateNewCardPosition(elements: number[]) {
  return elements.length !== 0
    ? elements.reduce((previousValue, currentValue) =>
        currentValue > previousValue ? currentValue : previousValue,
      ) + 1
    : 0;
}
