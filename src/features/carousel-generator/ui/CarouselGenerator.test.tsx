import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CarouselGenerator } from './CarouselGenerator';

describe('CarouselGenerator', () => {
  it('generates a carousel for a custom topic', async () => {
    const user = userEvent.setup();
    render(<CarouselGenerator />);
    const submit = await screen.findByRole('button', { name: 'Сделать карусель' }, { timeout: 3000 });
    const input = screen.getByLabelText('О чём пост?');
    await user.clear(input);
    await user.type(input, 'Как я учил SwiftUI');
    await user.click(submit);
    expect(await screen.findByRole('heading', { name: 'Как я учил SwiftUI' }, { timeout: 3000 })).toBeInTheDocument();
  });
});
