export default function calculatePosition(elements: number[]) {
  return elements.length !== 0
    ? elements.reduce((previousValue, currentValue) =>
        currentValue > previousValue ? currentValue : previousValue,
      ) + 1
    : 0;
}
