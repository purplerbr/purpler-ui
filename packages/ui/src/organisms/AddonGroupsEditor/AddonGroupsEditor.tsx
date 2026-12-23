import { Plus, Trash2 } from 'lucide-react';
import { useEffect, useId, useRef, type ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { Text } from '../../atoms/Text/Text';
import { FormField } from '../../molecules/FormField/FormField';
import { cn } from '../../utils/cn';
import {
  addonGroupsEditorGroupVariants,
  addonGroupsEditorVariants,
} from './AddonGroupsEditor.variants';

/** Fields hold what was typed; the app parses and validates them. */
export interface AddonOptionDraft {
  id: string;
  name: string;
  price: string;
}

export interface AddonGroupDraft {
  id: string;
  name: string;
  min: string;
  max: string;
  options: AddonOptionDraft[];
}

export type AddonGroupsEditorProps = Omit<ComponentProps<'div'>, 'children' | 'onChange'> & {
  value: readonly AddonGroupDraft[];
  onChange: (value: AddonGroupDraft[]) => void;
  /** Keys: `{groupId}.name|min|max|options` and `{optionId}.name|price`. */
  errors?: Readonly<Record<string, string | undefined>> | undefined;
  disabled?: boolean;
};

const newOption = (): AddonOptionDraft => ({ id: crypto.randomUUID(), name: '', price: '' });

type GroupProps = {
  group: AddonGroupDraft;
  position: number;
  prefix: string;
  errors: NonNullable<AddonGroupsEditorProps['errors']>;
  disabled: boolean;
  onChange: (group: AddonGroupDraft) => void;
  onRemove: () => void;
  onAddOption: (option: AddonOptionDraft) => void;
};

function Group({
  group,
  position,
  prefix,
  errors,
  disabled,
  onChange,
  onRemove,
  onAddOption,
}: GroupProps) {
  const addRef = useRef<HTMLButtonElement>(null);
  const name = group.name || String(position);
  const optionsError = errors[`${group.id}.options`];
  const required = Number(group.min) > 0;
  const setOption = (id: string, patch: Partial<AddonOptionDraft>) => {
    onChange({
      ...group,
      options: group.options.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  return (
    <fieldset className={cn(addonGroupsEditorGroupVariants())} disabled={disabled}>
      <legend className="sr-only">Grupo {name}</legend>
      <div className="flex items-center justify-between gap-2">
        <Badge variant={required ? 'primary' : 'secondary'}>
          {required ? 'Obrigatório' : 'Opcional'}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remover o grupo ${name}`}
          onClick={onRemove}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_7rem_7rem]">
        <FormField
          label="Nome do grupo"
          className="col-span-2 md:col-span-1"
          error={errors[`${group.id}.name`]}
        >
          <Input
            id={`${prefix}-${group.id}`}
            value={group.name}
            onChange={(event) => {
              onChange({ ...group, name: event.target.value });
            }}
          />
        </FormField>
        {(['min', 'max'] as const).map((key) => (
          <FormField
            key={key}
            label={key === 'min' ? 'Mínimo' : 'Máximo'}
            error={errors[`${group.id}.${key}`]}
          >
            <Input
              type="number"
              inputMode="numeric"
              min={key === 'min' ? 0 : 1}
              value={group[key]}
              onChange={(event) => {
                onChange({ ...group, [key]: event.target.value });
              }}
            />
          </FormField>
        ))}
      </div>
      {group.options.map((option, index) => (
        <div
          key={option.id}
          className="grid grid-cols-[1fr_6rem_auto] items-start gap-2 md:grid-cols-[1fr_8rem_auto]"
        >
          <FormField
            label={
              <span>
                Opção <span className="sr-only">{index + 1}</span>
              </span>
            }
            error={errors[`${option.id}.name`]}
          >
            <Input
              id={`${prefix}-${option.id}`}
              value={option.name}
              onChange={(event) => {
                setOption(option.id, { name: event.target.value });
              }}
            />
          </FormField>
          <FormField
            label={
              <span>
                Preço <span className="sr-only">da opção {index + 1}</span> (R$)
              </span>
            }
            error={errors[`${option.id}.price`]}
          >
            <Input
              inputMode="decimal"
              placeholder="0,00"
              value={option.price}
              onChange={(event) => {
                setOption(option.id, { price: event.target.value });
              }}
            />
          </FormField>
          <Button
            variant="ghost"
            size="icon"
            className="mt-6"
            aria-label={`Remover a opção ${option.name || String(index + 1)}`}
            onClick={() => {
              // This button leaves the page, so the focus moves to one that stays.
              addRef.current?.focus();
              onChange({ ...group, options: group.options.filter(({ id }) => id !== option.id) });
            }}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      ))}
      {optionsError ? (
        <Text role="alert" size="small" tone="destructive">
          {optionsError}
        </Text>
      ) : null}
      <Button
        ref={addRef}
        variant="ghost"
        size="sm"
        className="self-start"
        aria-label={`Adicionar opção ao grupo ${name}`}
        onClick={() => {
          onAddOption(newOption());
        }}
      >
        <Plus aria-hidden="true" />
        Adicionar opção
      </Button>
    </fieldset>
  );
}

/** Add-on groups of a product: name, minimum, maximum and priced options. */
export function AddonGroupsEditor({
  className,
  value,
  onChange,
  errors = {},
  disabled = false,
  ...props
}: AddonGroupsEditorProps) {
  const prefix = useId();
  const added = useRef<string>(null);
  const addRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (added.current === null) return;
    document.getElementById(`${prefix}-${added.current}`)?.focus();
    added.current = null;
  }, [value, prefix]);

  const set = (id: string, group: AddonGroupDraft) => {
    onChange(value.map((item) => (item.id === id ? group : item)));
  };

  return (
    <div
      data-slot="addon-groups-editor"
      className={cn(addonGroupsEditorVariants(), className)}
      {...props}
    >
      {value.map((group, index) => (
        <Group
          key={group.id}
          group={group}
          position={index + 1}
          prefix={prefix}
          errors={errors}
          disabled={disabled}
          onChange={(next) => {
            set(group.id, next);
          }}
          onRemove={() => {
            addRef.current?.focus();
            onChange(value.filter(({ id }) => id !== group.id));
          }}
          onAddOption={(option) => {
            added.current = option.id;
            set(group.id, { ...group, options: [...group.options, option] });
          }}
        />
      ))}
      <Button
        ref={addRef}
        variant="outline"
        disabled={disabled}
        onClick={() => {
          const group = {
            id: crypto.randomUUID(),
            name: '',
            min: '0',
            max: '1',
            options: [newOption()],
          };
          added.current = group.id;
          onChange([...value, group]);
        }}
      >
        <Plus aria-hidden="true" />
        Adicionar grupo
      </Button>
    </div>
  );
}
