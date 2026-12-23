import React, { createContext, useContext, useMemo, useState } from 'react';

interface SelectionContextValue {
  selectedServiceIds: string[];
  selectedSystemIds: string[];
  toggleService: (id: string) => void;
  toggleSystem: (id: string) => void;
  isBatchSelected: (sector: string, ids: string[]) => boolean;
  toggleSystemsBatch: (sector: string, ids: string[]) => void;
  removeService: (id: string) => void;
  removeSystem: (id: string) => void;
  clearAll: () => void;
  totalCount: number;
}

const SelectionContext = createContext<SelectionContextValue | null>(null);

// Keep each installation's contribution separate from individually selected items.
type SystemSelections = Record<string, string[]>;

function withoutSystem(groups: SystemSelections, id: string): SystemSelections {
  return Object.fromEntries(Object.entries(groups).map(([key, ids]) =>
    [key, ids.filter(item => item !== id)]
  ));
}

export const SelectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [systems, setSystems] = useState<SystemSelections>({});

  const value = useMemo<SelectionContextValue>(() => {
    const selectedSystemIds = [...new Set(Object.values(systems).flat())];
    return {
      selectedServiceIds,
      selectedSystemIds,
      toggleService: (id) =>
        setSelectedServiceIds((prev) =>
          prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        ),
      toggleSystem: id => setSystems(prev =>
        Object.values(prev).some(ids => ids.includes(id))
          ? withoutSystem(prev, id)
          : { ...prev, individual: [...(prev.individual ?? []), id] }
      ),
      isBatchSelected: (sector, ids) => ids.every(id => systems[sector]?.includes(id)),
      toggleSystemsBatch: (sector, ids) => setSystems(prev => ({
        ...prev,
        [sector]: ids.every(id => prev[sector]?.includes(id)) ? [] : ids,
      })),
      removeService: (id) =>
        setSelectedServiceIds((prev) => prev.filter((item) => item !== id)),
      removeSystem: id => setSystems(prev => withoutSystem(prev, id)),
      clearAll: () => {
        setSelectedServiceIds([]);
        setSystems({});
      },
      totalCount: selectedServiceIds.length + selectedSystemIds.length,
    };
  }, [selectedServiceIds, systems]);

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
};

export const useSelection = (): SelectionContextValue => {
  const ctx = useContext(SelectionContext);
  if (!ctx) {
    throw new Error('useSelection must be used within SelectionProvider');
  }
  return ctx;
};
