import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CardTag = ({
  title,
  description,
  content,
  footer,
}: {
  title: string;
  description: string;
  content: React.ReactNode;
  footer: React.ReactNode;
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="card-tag">{content}</CardContent>
      <CardFooter>{footer}</CardFooter>
    </Card>
  );
};

export default CardTag;
