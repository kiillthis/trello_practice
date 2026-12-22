export default function calculatePosition(elements: number[]) {
  return elements.length !== 0
    ? elements.reduce((previousValue, currentValue) =>
        currentValue > previousValue ? currentValue : previousValue,
      ) + 1
    : 0;
}

export function calculateNewDBPosition(
  positions: number[],
  index: number,
): number {
  if (positions.length === 1) {
    return positions[0];
  } else if (index === 0) {
    return positions[1] - 1;
  } else if (positions.length - 1 === index) {
    return positions[positions.length - 2] + 1;
  } else {
    return (positions[index - 1] + positions[index + 1]) / 2;
  }
}
