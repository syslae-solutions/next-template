"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Checkbox } from "@/components/ui/checkbox";
import type { CreateRole } from "@/domains/roles/types";
import { getPermissionModules } from "@/utils/permissions";
import { useSession } from "next-auth/react";
import { type Control, Controller } from "react-hook-form";
import {
  isModuleFullySelected,
  toggleModulePermission,
  toggleModulePermissions,
} from "./helpers";

interface RoleFieldsProps {
  control: Control<CreateRole>;
}

const checkboxClassName =
  "border-primary/70 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground";

export function RoleFields({ control }: RoleFieldsProps) {
  const { data: session } = useSession();
  const groups = getPermissionModules(session?.user.permissions ?? []);

  return (
    <>
      <ControlledInput
        name="name"
        control={control}
        label="Nome"
        placeholder="Informe o nome"
        rules={{
          required: "Informe o nome.",
          maxLength: { value: 100, message: "Use até 100 caracteres." },
          pattern: { value: /\S/, message: "Informe o nome." },
        }}
      />

      <Controller
        control={control}
        name="permissions"
        render={({ field: { value = [], onChange } }) => (
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-foreground text-sm font-medium">Permissões</p>
              <p className="text-muted-foreground text-sm">
                As ações incluem visualizar o módulo. Atribuir cargos também
                inclui visualizar cargos.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {groups.map((group) => {
                const moduleValues = group.permissions.map(
                  (option) => option.value
                );
                const allSelected = isModuleFullySelected(value, moduleValues);

                return (
                  <fieldset
                    key={group.name}
                    className="border-border bg-card rounded-xl border p-4"
                  >
                    <div className="border-border mb-3 border-b pb-3">
                      <label className="flex cursor-pointer items-center gap-2.5 select-none">
                        <Checkbox
                          checked={allSelected}
                          onCheckedChange={(checked) =>
                            onChange(
                              toggleModulePermissions(
                                value,
                                moduleValues,
                                Boolean(checked)
                              )
                            )
                          }
                          className={checkboxClassName}
                        />
                        <span className="text-foreground text-sm font-semibold">
                          {group.label}
                        </span>
                      </label>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {group.permissions.map((option) => (
                        <label
                          key={option.value}
                          className="text-muted-foreground hover:text-foreground flex cursor-pointer items-center gap-2.5 text-sm transition-colors select-none"
                        >
                          <Checkbox
                            checked={value.includes(option.value)}
                            onCheckedChange={(checked) =>
                              onChange(
                                toggleModulePermission(
                                  value,
                                  moduleValues,
                                  option.value,
                                  Boolean(checked)
                                )
                              )
                            }
                            className={checkboxClassName}
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </div>
        )}
      />
    </>
  );
}
