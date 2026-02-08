import React from 'react'

const Card = (props) => {
  return (
    <>
    <div className="overflow-hidden rounded-xl h-40 w-44 bg-white">
            <a href={props.ele.url} target="_blank">
              <img
                className="h-full w-full object-cover"
                src={props.ele.download_url}
                alt=""
              />
            </a>
          </div>
          <h2 className="font-bold text-lg">{props.ele.author}</h2>
          
          
          </>
  )
}

export default Card
