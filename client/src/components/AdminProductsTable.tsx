import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Edit, Trash2, Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
}

interface AdminProductsTableProps {
  products: Product[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onAdd: () => void;
}

export default function AdminProductsTable({ 
  products, 
  onEdit, 
  onDelete, 
  onAdd 
}: AdminProductsTableProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif" data-testid="text-products-title">
            Produtos
          </h1>
          <p className="text-muted-foreground" data-testid="text-products-description">
            Gerencie todos os produtos da loja
          </p>
        </div>
        <Button onClick={onAdd} data-testid="button-add-product">
          <Plus className="mr-2 h-4 w-4" />
          Adicionar Produto
        </Button>
      </div>

      <Card className="overflow-visible">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Imagem</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} data-testid={`row-product-${product.id}`}>
                <TableCell>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-md bg-muted"
                    data-testid={`img-admin-product-${product.id}`}
                  />
                </TableCell>
                <TableCell className="font-medium" data-testid={`text-admin-product-name-${product.id}`}>
                  {product.name}
                </TableCell>
                <TableCell data-testid={`text-admin-product-category-${product.id}`}>
                  {product.category}
                </TableCell>
                <TableCell className="font-semibold text-primary" data-testid={`text-admin-product-price-${product.id}`}>
                  R$ {product.price.toFixed(2)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(product.id)}
                      data-testid={`button-edit-${product.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(product.id)}
                      data-testid={`button-delete-${product.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
