// material
import { Container } from '@mui/material';
// hooks
import useAuth from 'src/hooks/useAuth';
import useSettings from 'src/hooks/useSettings';
// components
import Page from 'src/components/Page';

// ----------------------------------------------------------------------

export default function TestRoute() {
  const { themeStretch } = useSettings();
  const { user } = useAuth();

  return (
    <Page title="General: App | Minimal-UI">
      <Container maxWidth={themeStretch ? false : 'xl'}>
        Here is an testing route Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, necessitatibus! Animi,
        quae, dolorum inventore consequuntur expedita quod id vero, quia unde maiores velit hic nisi assumenda placeat
        cupiditate magnam. Provident rem id nam quidem consectetur alias ipsum voluptas aperiam eius iure, maxime quae
        labore in, eveniet nostrum! Aspernatur quos vitae autem nesciunt quam, in quae voluptas nisi esse repellendus,
        maiores doloremque earum libero cupiditate pariatur harum vero commodi aliquam veniam fuga odio! Minima
        doloremque aliquid, perferendis iusto aspernatur quibusdam quis placeat tempore sequi eos eligendi. Vel,
        perferendis fugiat, cupiditate reprehenderit, maiores facere fugit beatae illum illo odit et distinctio quod!
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, necessitatibus! Animi, quae, dolorum inventore
        consequuntur expedita quod id vero, quia unde maiores velit hic nisi assumenda placeat cupiditate magnam.
        Provident rem id nam quidem consectetur alias ipsum voluptas aperiam eius iure, maxime quae labore in, eveniet
        nostrum! Aspernatur quos vitae autem nesciunt quam, in quae voluptas nisi esse repellendus, maiores doloremque
        earum libero cupiditate pariatur harum vero commodi aliquam veniam fuga odio! Minima doloremque aliquid,
        perferendis iusto aspernatur quibusdam quis placeat tempore sequi eos eligendi. Vel, perferendis fugiat,
        cupiditate reprehenderit, maiores facere fugit beatae illum illo odit et distinctio quod! Lorem ipsum dolor sit
        amet, consectetur adipisicing elit. Error, necessitatibus! Animi, quae, dolorum inventore consequuntur expedita
        quod id vero, quia unde maiores velit hic nisi assumenda placeat cupiditate magnam. Provident rem id nam quidem
        consectetur alias ipsum voluptas aperiam eius iure, maxime quae labore in, eveniet nostrum! Aspernatur quos
        vitae autem nesciunt quam, in quae voluptas nisi esse repellendus, maiores doloremque earum libero cupiditate
        pariatur harum vero commodi aliquam veniam fuga odio! Minima doloremque aliquid, perferendis iusto aspernatur
        quibusdam quis placeat tempore sequi eos eligendi. Vel, perferendis fugiat, cupiditate reprehenderit, maiores
        facere fugit beatae illum illo odit et distinctio quod! Lorem ipsum dolor sit amet, consectetur adipisicing
        elit. Error, necessitatibus! Animi, quae, dolorum inventore consequuntur expedita quod id vero, quia unde
        maiores velit hic nisi assumenda placeat cupiditate magnam. Provident rem id nam quidem consectetur alias ipsum
        voluptas aperiam eius iure, maxime quae labore in, eveniet nostrum! Aspernatur quos vitae autem nesciunt quam,
        in quae voluptas nisi esse repellendus, maiores doloremque earum libero cupiditate pariatur harum vero commodi
        aliquam veniam fuga odio! Minima doloremque aliquid, perferendis iusto aspernatur quibusdam quis placeat tempore
        sequi eos eligendi. Vel, perferendis fugiat, cupiditate reprehenderit, maiores facere fugit beatae illum illo
        odit et distinctio quod! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, necessitatibus! Animi,
        quae, dolorum inventore consequuntur expedita quod id vero, quia unde maiores velit hic nisi assumenda placeat
        cupiditate magnam. Provident rem id nam quidem consectetur alias ipsum voluptas aperiam eius iure, maxime quae
        labore in, eveniet nostrum! Aspernatur quos vitae autem nesciunt quam, in quae voluptas nisi esse repellendus,
        maiores doloremque earum libero cupiditate pariatur harum vero commodi aliquam veniam fuga odio! Minima
        doloremque aliquid, perferendis iusto aspernatur quibusdam quis placeat tempore sequi eos eligendi. Vel,
        perferendis fugiat, cupiditate reprehenderit, maiores facere fugit beatae illum illo odit et distinctio quod!
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, necessitatibus! Animi, quae, dolorum inventore
        consequuntur expedita quod id vero, quia unde maiores velit hic nisi assumenda placeat cupiditate magnam.
        Provident rem id nam quidem consectetur alias ipsum voluptas aperiam eius iure, maxime quae labore in, eveniet
        nostrum! Aspernatur quos vitae autem nesciunt quam, in quae voluptas nisi esse repellendus, maiores doloremque
        earum libero cupiditate pariatur harum vero commodi aliquam veniam fuga odio! Minima doloremque aliquid,
        perferendis iusto aspernatur quibusdam quis placeat tempore sequi eos eligendi. Vel, perferendis fugiat,
        cupiditate reprehenderit, maiores facere fugit beatae illum illo odit et distinctio quod! Lorem ipsum dolor sit
        amet, consectetur adipisicing elit. Error, necessitatibus! Animi, quae, dolorum inventore consequuntur expedita
        quod id vero, quia unde maiores velit hic nisi assumenda placeat cupiditate magnam. Provident rem id nam quidem
        consectetur alias ipsum voluptas aperiam eius iure, maxime quae labore in, eveniet nostrum! Aspernatur quos
        vitae autem nesciunt quam, in quae voluptas nisi esse repellendus, maiores doloremque earum libero cupiditate
        pariatur harum vero commodi aliquam veniam fuga odio! Minima doloremque aliquid, perferendis iusto aspernatur
        quibusdam quis placeat tempore sequi eos eligendi. Vel, perferendis fugiat, cupiditate reprehenderit, maiores
        facere fugit beatae illum illo odit et distinctio quod! Lorem ipsum dolor sit amet, consectetur adipisicing
        elit. Error, necessitatibus! Animi, quae, dolorum inventore consequuntur expedita quod id vero, quia unde
        maiores velit hic nisi assumenda placeat cupiditate magnam. Provident rem id nam quidem consectetur alias ipsum
        voluptas aperiam eius iure, maxime quae labore in, eveniet nostrum! Aspernatur quos vitae autem nesciunt quam,
        in quae voluptas nisi esse repellendus, maiores doloremque earum libero cupiditate pariatur harum vero commodi
        aliquam veniam fuga odio! Minima doloremque aliquid, perferendis iusto aspernatur quibusdam quis placeat tempore
        sequi eos eligendi. Vel, perferendis fugiat, cupiditate reprehenderit, maiores facere fugit beatae illum illo
        odit et distinctio quod!
      </Container>
    </Page>
  );
}
