import { ButtonProps } from './Button.js';
import styles from './Button.module.scss';

export const getVariantClassName = (variant: ButtonProps['size']) => {
	return styles[`button-${variant}`];
};
