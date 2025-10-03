import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "./Loading";
import { restBase } from "./Utilities";
import FeaturedImage from "./FeaturedImage";

const RelatedProjects = ({ ids }) => {
  // Update the restPath to query the Work post type
  // Only include posts that match the ids passed in: https://developer.wordpress.org/rest-api/reference/posts/#arguments
  // Make sure to get the featured image data too
  const restPath =
    restBase + `fwd-work?_embed&include=${ids.join(",")}`;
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
        <section className="related-projects">
          <h2>Related Projects</h2>
          {restData.map((work) => (
            <article key={work.id} id={`work-${work.id}`}>
              {work.featured_media !== 0 && work._embedded && (
                <FeaturedImage
                  featuredImageObject={work._embedded["wp:featuredmedia"][0]}
                />
              )}
              <Link to={`/works/${work.slug}`}>
                <h3>{work.title.rendered}</h3>
              </Link>
            </article>
          ))}
          <Link to="/works" className="all-works-link">
            View All Works
          </Link>
        </section>
      ) : (
        <Loading />
      )}
    </>
  );
};

export default RelatedProjects;
