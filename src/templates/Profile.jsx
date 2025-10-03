import { useState, useEffect } from "react";
import Loading from "../utilities/Loading";
import { restBase } from "../utilities/Utilities";
import ACFImage from "../utilities/ACFImage";
import RelatedProjects from "../utilities/RelatedProjects";

const Profile = () => {
  const restPath = restBase + "pages/262?_embed&acf_format=standard";
  const [restData, setData] = useState(null);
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

  if (!isLoaded || !restData) return <Loading />;

  const { profile_name, profile_bio, profile_photo, related_projects } =
    restData.acf || {};

  return (
    <>
      <title>{`${restData.title.rendered} | Mindset Headless`}</title>
      <article id={`post-${restData.id}`}>
        <h1>{restData.title.rendered}</h1>

        {profile_name && <h2>{profile_name}</h2>}

        {profile_bio && (
          <div dangerouslySetInnerHTML={{ __html: profile_bio }} />
        )}

        {profile_photo && <ACFImage acfImageObject={profile_photo} />}

        {related_projects && related_projects.length > 0 && (
          <RelatedProjects ids={related_projects} />
        )}
      </article>
    </>
  );
};

export default Profile;
