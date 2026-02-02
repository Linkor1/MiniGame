import type { CSSProperties } from 'react';
import classes from './Block.module.css';

export type BlockProps = {
    value?: number;
    active?: CSSProperties;
    onClick: () => void;
};

export function Block({ value, active, onClick }: BlockProps) {
    return (
        <div className={classes.block} style={active} onClick={onClick}>
            {value !== 0 ? value : ''}
        </div>
    );
}
