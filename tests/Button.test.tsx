import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '../src/components/Button/Button';
import styles from '../src/components/Button/Button.module.scss';

describe('Button themes', () => {
	it('uses the palette of the selected mode when custom colors are empty', () => {
		const { rerender } = render(
			<Button mode="dark" size="lg" label="Button" color="" background="" />,
		);
		const button = screen.getByRole('button', { name: 'Button' });

		expect(button.classList.contains(styles.dark)).toBe(true);
		expect(button.style.backgroundColor).toBe('');
		expect(button.style.color).toBe('');

		rerender(<Button mode="light" size="lg" label="Button" color="" background="" />);

		expect(button.classList.contains(styles.light)).toBe(true);
		expect(button.classList.contains(styles.dark)).toBe(false);
		expect(button.style.backgroundColor).toBe('');
		expect(button.style.color).toBe('');
	});
});
