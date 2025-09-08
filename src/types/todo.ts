export type TodosProps = {
  id: string;
  title: string;
  completed: boolean;
  priority: null | 'LOW' | 'MEDIUM' | 'HIGH';
  date: string;
};
