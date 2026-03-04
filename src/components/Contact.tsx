type ContactProps = {
  data: {
    name: string;
    title: string;
    address: string;
    phone: string;
    email: string;
  };
};

export default function Contact({ data }: ContactProps) {
  return (
    <section>
      <h2>{data.name}</h2>
      <p>{data.title}</p>
      <p>{data.address}</p>
      <p>{data.phone}</p>
      <p>{data.email}</p>
    </section>
  );
}