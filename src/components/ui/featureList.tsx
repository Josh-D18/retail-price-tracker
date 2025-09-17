import Image from "next/image";

interface Feature {
  src: string;
  title: string;
  description: string;
}

interface IFeatureList {
  array: Feature[];
}

export function FeatureList(list: IFeatureList) {
  const { array } = list;
  return (
    <>
      {array.length > 0 ? (
        array.map(({ src, title, description }) => (
          <div className="w-full flex flex-col">
            <Image src={src} alt="feature icon" width={25} height={25} />
            <h3 className="">{title}</h3>
            <p>{description}</p>
          </div>
        ))
      ) : (
        <p>Could Not Retrieve Features</p>
      )}
    </>
  );
}
