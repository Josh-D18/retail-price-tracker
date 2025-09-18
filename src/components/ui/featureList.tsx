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
          <div className="w-full lg:w-[250px] h-auto flex flex-col mb-6 mt-6 lg:mt-0" key={title}>
            <Image src={src} 
              alt="feature icon" 
              width="0"
              height="0"
              sizes="100vw"
              className="w-[70px] h-auto"/>
            <h3 className="text-lg">{title}</h3>
            <p className="">{description}</p>
          </div>
        ))
      ) : (
        <p>Could Not Retrieve Features</p>
      )}
    </>
  );
}
