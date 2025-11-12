import React from 'react';
import {
    ComponentWithConditionPropsWithFunctionChildren
} from '@/types/if-types';
export const If : React.FC<ComponentWithConditionPropsWithFunctionChildren> = ({ condition, children }) => {
    if (!children) return null;

    const conditionResult = Boolean(typeof condition === 'function' ? condition() : condition);

    if (!conditionResult) return null;

    return <>{children}</>;
};

export function isPresent<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}
