import type { ReactElement, ReactNode } from 'react';
import classes from './Wrapper.module.css';
import svg from 'assets/react.svg';

export type WrapperProps = {
    title?: string | ReactElement;
    width?: number;
    column?: boolean;
    center?: boolean;
    children: ReactNode;
};

export function Wrapper({ title, width, column, center, children }: WrapperProps) {
    return (
        <>
            {title && (
                <header className={classes.header}>
                    <h2>{title}</h2>
                    <img src={svg} alt="React" />
                </header>
            )}

            <div
                className={`${classes.wrapper} ${column ? classes.column : ''} ${
                    center ? classes.center : ''
                }`}
                style={width ? { maxWidth: `${width}px` } : undefined}
            >
                {children}
            </div>
        </>
    );
}
