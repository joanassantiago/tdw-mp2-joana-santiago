import { useParams } from "react-router";

export default function CountryDetailPage() {
  const { code } = useParams();
  return <h1>País: {code}</h1>;
}
