import React from 'react';
import { HstColorSelect, HstRadio, HstText, Story, Variant } from '@histoire/plugin-react';
import { Button, type ButtonProps } from './Button';

const initialState = (size: ButtonProps['size']): ButtonProps => ({
	size,
	label: 'Button',
	mode: 'dark',
	background: '',
	color: '',
});

// Histoire uses a reactive state object shared between controls and the preview.
export default function ButtonStory() {
	return (
		<Story<ButtonProps>
			title="Example/Button"
			controls={({ state }) => (
				<>
					<HstText
						title="Label"
						value={state.label}
						onChange={(value) => (state.label = value)}
					/>
					<HstColorSelect
						title="Background"
						value={state.background}
						onChange={(value) => (state.background = value)}
					/>
					<HstColorSelect
						title="Color"
						value={state.color}
						onChange={(value) => (state.color = value)}
					/>
					<HstRadio
						title="Size"
						options={['sm', 'md', 'lg']}
						value={state.size}
						onChange={(value) => (state.size = value)}
					/>
					<HstRadio
						title="Mode"
						options={['light', 'dark']}
						value={state.mode}
						onChange={(value) => (state.mode = value)}
					/>
				</>
			)}
		>
			<Variant<ButtonProps> title="Large" initState={() => initialState('lg')}>
				{({ state }) => <Button {...state} />}
			</Variant>
			<Variant<ButtonProps> title="Small" initState={() => initialState('sm')}>
				{({ state }) => <Button {...state} />}
			</Variant>
		</Story>
	);
}
