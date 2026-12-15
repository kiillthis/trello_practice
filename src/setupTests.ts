import { render } from '@testing-library/react';
import TitleForm from './ui/TitleForm';
import { expect, test } from 'vitest';

test('Form test', () => {
  const { getByText, getByRole, container } = render(<TitleForm />);


  expect(container).toBeInTheDocument();
});