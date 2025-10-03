import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../utilities/Loading";
import { restBase } from "../utilities/Utilities";
import FeaturedImage from "../utilities/FeaturedImage";

const Works = () => {
  const restPath = restBase + "fwd-work?_embed&orderby=title&order=asc";
  const [restData, setData] = useState([]);
  const [isLoaded, setLoadStatus] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(restPath);
      if (response.ok) {
        const data = await response.json();
        setData(data);
        setLoadStatus(true);
      } else {
        setLoadStatus(false);
      }
    };
    fetchData();
  }, [restPath]);

  return (
    <>
      {isLoaded ? (
        <>
          <title>Blog | Mindset Headless</title>
          <h1>Works</h1>
          {restData.map((work) => (
            <article key={work.id} id={`work-${work.id}`}>
              {work.featured_media !== 0 && work._embedded && (
                <FeaturedImage
                  featuredImageObject={work._embedded["wp:featuredmedia"][0]}
                />
              )}

              {work.title?.rendered && <h2>{work.title.rendered}</h2>}

              <div
                className="entry-content"
                dangerouslySetInnerHTML={{ __html: work.content.rendered }}
              ></div>

              {work._embedded?.["wp:term"]?.[0]?.map((term) =>
                term.taxonomy === "fwd-work-category" ? (
                  <p key={term.id} className="work-category">
                    Work Category: {term.name}
                  </p>
                ) : null
              )}
            </article>
          ))}
        </>
      ) : (
        <Loading />
      )}
    </>
  );
};

export default Works;
