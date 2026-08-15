import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  TransactionCategory,
  TransactionStatus,
  TransactionType
} from "../types";

import { TRANSACTION_CATEGORIES } from "../types";

type TransactionFormProps = {
  onSubmit: (transaction: {
    description: string;
    type: TransactionType;
    amount: number;
    category: TransactionCategory;
    date: string;
    status: TransactionStatus;
  }) => void;
  onCancel: () => void;
};

export function TransactionForm({
  onSubmit,
  onCancel,
}: TransactionFormProps) {
  const [description, setDescription] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] =
    useState<TransactionCategory>("other");
  const [date, setDate] = useState("");
  const [status, setStatus] =
    useState<TransactionStatus>("pending");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (!description.trim() || parsedAmount <= 0 || !date) {
      return;
    }

    onSubmit({
      description: description.trim(),
      type,
      amount: parsedAmount,
      category,
      date,
      status,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="description">
          Descrição
        </Label>

        <Input
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Ex.: Supermercado"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Tipo</Label>

          <Select
            value={type}
            onValueChange={(value) =>
              setType(value as TransactionType)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="income">
                Entrada
              </SelectItem>

              <SelectItem value="expense">
                Saída
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">
            Valor
          </Label>

          <Input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0,00"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Categoria</Label>

          <Select
            value={category}
            onValueChange={(value) =>
              setCategory(value as TransactionCategory)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione a categoria" />
            </SelectTrigger>

            <SelectContent>
              <SelectContent>
                {Object.entries(TRANSACTION_CATEGORIES).map(
                  ([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">
            Data
          </Label>

          <Input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Status</Label>

        <Select
          value={status}
          onValueChange={(value) =>
            setStatus(value as TransactionStatus)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione o status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="paid">
              Pago
            </SelectItem>

            <SelectItem value="pending">
              Pendente
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>

        <Button type="submit">
          Salvar transação
        </Button>
      </div>
    </form>
  );
}