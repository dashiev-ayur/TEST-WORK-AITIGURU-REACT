import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { z } from "zod";
import { AppDialog } from "@/shared/components/Dialog";
import { Button, LabeledInput } from "@/shared/components";
import {
  IconBanknote,
  IconBarcode,
  IconBuilding,
  IconPackage,
  IconPlus,
} from "@/shared/icons";

const schema = z.object({
  name: z.string().trim().min(1, "Введите наименование"),
  price: z
    .string()
    .trim()
    .min(1, "Введите цену")
    .refine(
      (v) => {
        const n = Number(v.replace(",", "."));
        return !Number.isNaN(n) && n > 0;
      },
      { message: "Укажите корректную цену больше 0" },
    ),
  vendor: z.string().trim().min(1, "Введите вендора"),
  sku: z.string().trim().min(1, "Введите артикул"),
});

export type FormValues = z.infer<typeof schema>;

const AddProductDialog = () => {
  const [open, setOpen] = useState(false);

  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      price: "",
      vendor: "",
      sku: "",
    },
  });

  const onSubmit = () => {
    startTransition(async () => {
      try {
        // TODO: addOptimisticProduct(values);
        // TODO: await createProduct(values);
        toast.success("Позиция успешно добавлена.");
        // или
        // throw new Error("Создание продукта пока не работает. Попробуйте позже.");        
        
        reset();
        setOpen(false);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Не удалось добавить позицию!",
        );
      } finally {
        //
      }
    });
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          reset();
        }
      }}
      title="Добавить позицию"
      trigger={
        <Button
          type="button"
          variant="primary"
          icon={<IconPlus className="size-5" />}
        >
          Добавить
        </Button>
      }
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <LabeledInput
          control={control}
          name="name"
          label="Наименование"
          autoComplete="off"
          leftIcon={<IconPackage className="size-5" />}
        />
        <LabeledInput
          control={control}
          name="price"
          label="Цена, ₽"
          autoComplete="off"
          inputMode="decimal"
          leftIcon={<IconBanknote className="size-5" />}
        />
        <LabeledInput
          control={control}
          name="vendor"
          label="Вендор"
          autoComplete="off"
          leftIcon={<IconBuilding className="size-5" />}
        />
        <LabeledInput
          control={control}
          name="sku"
          label="Артикул"
          autoComplete="off"
          leftIcon={<IconBarcode className="size-5" />}
        />
        <Button type="submit" size="lg">
          Сохранить
        </Button>
      </form>
    </AppDialog>
  );
};

export default AddProductDialog;
