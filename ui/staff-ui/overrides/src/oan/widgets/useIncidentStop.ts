'use client';

import { useCallback } from 'react';
import { toast } from 'react-toastify';
import { MISSING } from './IncidentTable';
import { incidentStop } from './incidentRules';
import { useSay } from './RowFill';

type Store = { getState(): { widget: { values: Record<string, any> } } };

/** The intake form's Submit, except that it stops and names the lands that still need an incident. */
export function useIncidentStop(sections: unknown, saved: Record<string, any> | undefined, store: Store, submit: () => void): () => void {
    const say = useSay();
    return useCallback(() => {
        const missing = incidentStop(sections, store.getState().widget.values, saved);
        if (missing.length) toast.warn(`${say(...MISSING)} ${missing.join(', ')}`);
        else submit();
    }, [saved, say, sections, store, submit]);
}
