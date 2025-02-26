import {api} from '@basaldev/blocks-frontend-sdk';

export interface HomeBlockProps {
  isLoading: boolean;
  categories?: api.CategoryResponse[];
}

export function HomeBlock({isLoading, categories}: HomeBlockProps) {
  return (
    <div>
      <h1>HomeBlock</h1>
      <div>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <div>
            {categories && (
              <>
                <h2>Categories</h2>
                <ul
                  style={{
                    textAlign: 'left',
                    width: '150px',
                    margin: '0 auto',
                  }}
                >
                  {categories.map((category, idx) => (
                    <li key={idx}>{category.description}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
