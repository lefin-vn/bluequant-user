'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { useIntlPathname, useIntlRouter } from '@/navigation';
import { Box, Button, Grid, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BlogDetailMoreItem } from './BlogDetailMoreItem';
import { BlogDetailRecommend } from './BlogDetailRecommend';

const blogContent = `
    K’Sante wipes his forehead, his bloodied fingers catching sweat and dirt. He stands with his back hunched, and wounds fresh, but still towers over the tensome attackers surrounding him. Beside them, fallen bodies lie baking in the Shuriman heat—all crazed followers of the Ascended who’ve been seeking K’Sante’s death.
The remaining zealots raise their swords. K’Sante sees glints of light on their blades. He knows the sun is watching overhead, its gaze awaiting his next move. He entertains the thought of dying here and spits on the ground. It was a simple ambush. He hadn’t become the Pride of Nazumah just to perish in the very savanna where his ancestors had overcome even grander foes. These were raiders at best—lost in some deranged sorcerer’s delusions of conquest.
The zealots holler and charge, shrublands echoing the rumble of their feet. K’Sante watches their movements. There’s no strategy here—only bloodlust. He grits his teeth, and, despite his battered legs, a bruised chest, and the taste of his own blood in his mouth, braces himself.
Metal clashes against metal. K’Sante’s ntofos block a lethal slash. He growls as he pushes against the zealot’s blade, the weight of his own weapons working in his favor. K’Sante had constructed them with that in mind, their hefty rectangular structure built from cobra-lion armor—one of the strongest materials in all of Shurima.
A zealot sneaks in with a sword and slices K’Sante’s cheek. He grunts from the pain and shoves his ntofos into the foe he’s blocking, causing them to collapse, then swings his weapons in an arc, striking the zealot who’d cut him. He chuckles. Somehow, slaying a Baccai seems easier now than fending off wave after wave of the Ascended’s zealots.
“Kill the nonbeliever!” cry his enemies. “The Magus demands it!”
K’Sante has many words he wishes to say about Xerath, but telling the Magus’ followers would be a waste. They’ll soon join their companions, unable to pass on any messages, and he’d rather speak to Xerath himself to let the Magus know it was he who slayed the Baccai abomination. To think the Magus, a self-declared “god,” would create a cobra-lion to terrorize innocent people...
K’Sante’s stomach churns in disgust. His people, his culture—they are his pride. And, unfortunately for the Magus’ followers, that pride fuels his survival. Eyes forward, he grips his weapons tighter as his enemies push their assault.
The zealots plunge toward him, attacking from all angles. How many are there? Four, five, six? His vision fades in and out—maybe due to heat, maybe due to exhaustion—and he steps forward, but his right knee buckles beneath him. Using his ntofos, he steadies himself and blocks strikes from above and below. His enemies are piling against him, now. They must think he’s hit his limit.
`;

export const BlogDetailComponent = () => {
  const t = useTranslations('index');
  const pathname = useIntlPathname();

  const router = useIntlRouter();
  return (
    <DefaultLayout background='#FFFFFF'>
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Grid
            container
            spacing={3}
            sx={{
              borderBottom: '2px solid #F2F2F2',
            }}
          >
            <Grid
              xs={12}
              sm={8}
              item
              sx={{
                borderRight: '2px solid #F2F2F2',
                paddingRight: 10,
              }}
            >
              <Stack gap={3}>
                <Typography variant='h3'>
                  EVERYTHING WE SHOULD HAVE SAID
                </Typography>

                <Button
                  variant='outlined'
                  startIcon={<BlackEditIconSvg />}
                  sx={{
                    mt: 1,
                    px: 2,
                    py: 1.5,
                    color: '#000',
                    background: '#FFFFFF',
                  }}
                  color='inherit'
                  onClick={() => router.push(`${pathname}/edit`)}
                >
                  {t('edit')}
                </Button>
              </Stack>
              <Typography variant={'sub' as any} mt={1.5}>
                15 Oct 2022 at 09:42 AM
              </Typography>
              <Box
                sx={{
                  paddingBottom: 10,
                }}
              >
                <Typography variant='body1'>{blogContent}</Typography>
              </Box>
            </Grid>
            <Grid xs={12} sm={4} item>
              <BlogDetailMoreItem />
            </Grid>
          </Grid>
          <BlogDetailRecommend />
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
