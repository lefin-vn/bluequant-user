'use client';
import { styled } from '@mui/material';
import { DefaultLayout } from '../layout/DefaultLayout';
import { TermPolicyBreadCrumbsNav } from './TermPolicyBreadCrumbsNav';

const TitleTermPolicy = styled('h1')(({ theme }) => ({
  textAlign: 'center',
  marginTop: 120,
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    textAlign: 'center',
    marginTop: 80,
  },
}));
const Box1 = styled('div')(({ theme }) => ({
  margin: 'auto',
  maxWidth: 771,
  width: '100%',
  padding: '0 16px',
  marginBottom: 120,
  // '& br': {
  //    lineHeight: '20px',
  //   marginBottom: '100px',
  // },
}));

export const TermPolicyComponent = () => {
  //   const t = useTranslations('TermPolicy_Component');
  //   const isSmDOwn = useMediaQuery((theme: Theme) =>
  //     theme.breakpoints.down('sm')
  //   );
  return (
    <DefaultLayout background={'#FFFFFF'}>
      <TermPolicyBreadCrumbsNav />
      <TitleTermPolicy>Term & Policy</TitleTermPolicy>
      <Box1>
        <p>
          K’Sante wipes his forehead, his bloodied fingers catching sweat and
          dirt. He stands with his back hunched, and wounds fresh, but still
          towers over the tensome attackers surrounding him. Beside them, fallen
          bodies lie baking in the Shuriman heat—all crazed followers of the
          Ascended who’ve been seeking K’Sante’s death.
          <br />
          <br />
          The remaining zealots raise their swords. K’Sante sees glints of light
          on their blades. He knows the sun is watching overhead, its gaze
          awaiting his next move. He entertains the thought of dying here and
          spits on the ground. It was a simple ambush. He hadn’t become the
          Pride of Nazumah just to perish in the very savanna where his
          ancestors had overcome even grander foes. These were raiders at
          best—lost in some deranged sorcerer’s delusions of conquest.
          <br />
          <br />
          The zealots holler and charge, shrublands echoing the rumble of their
          feet. K’Sante watches their movements. There’s no strategy here—only
          bloodlust. He grits his teeth, and, despite his battered legs, a
          bruised chest, and the taste of his own blood in his mouth, braces
          himself. <br />
          <br />
          Metal clashes against metal. K’Sante’s ntofos block a lethal slash. He
          growls as he pushes against the zealot’s blade, the weight of his own
          weapons working in his favor. K’Sante had constructed them with that
          in mind, their hefty rectangular structure built from cobra-lion
          armor—one of the strongest materials in all of Shurima.
          <br />
          <br />A zealot sneaks in with a sword and slices K’Sante’s cheek.
        </p>
      </Box1>
    </DefaultLayout>
  );
};
