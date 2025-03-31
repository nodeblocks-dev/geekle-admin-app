import {ErrorPage as ErrorPageComponent} from '../../components/Error';
import {useErrorPage} from '../../hooks/useErrorPage';
export const ErrorPage = () => {
  const {
    data: {isBlocked},
  } = useErrorPage();

  return <ErrorPageComponent isBlocked={isBlocked} />;
};
