import { Toggle } from "rsuite";
import "rsuite/Toggle/styles/index.css";
import { Button } from "./button";

export const Card = ({ logo, name, description, isActive, extensions, setExtensions}) => {

  //activa cada una de las cards  
  const onToggle = () => {

    const currentExtension = extensions.filter(extension =>extension.name == name)[0];

    const updateExtension = {...currentExtension, isActive: !currentExtension.isActive}
    console.log(updateExtension);

    const newExtensions = extensions.map(extension =>{
      if(extension.name === name){
        extension = {...updateExtension}
      }
      return extension;
    })
    setExtensions(newExtensions);
  }

  //Remueve cada de una de las cards
  const onRemove = () => {
    const filteredExtensions= extensions.filter(extension => extension.name !== name);
    setExtensions(filteredExtensions);
  }

  //Esta es cada una de las tarjetas de la extension list.
  return (
    <div className="bg-Neutral-0 rounded-lg p-4 shadow-sm dark:bg-Neutral-800
    dark:text-Neutral-0">
      <div className="flex gap-4 items-start mb-10">
        <img src={logo} alt="logo" />
        <div>
          <h2 className="text-[1.25rem] font-bold mb-2 dark:text-Neutral-0">{name}</h2>
          <p className="text-Neutral-600 text-[.9375rem] dark:text-Neutral-300">{description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Button handleClick={onRemove} textSmall>Remove</Button>
        <Toggle onClick={onToggle} checked={isActive} color="red"/>
      </div>
    </div>
  );
};
